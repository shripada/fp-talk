import assert from 'assert';

// pure, single-arg helpers
const increment = (n: number) => n + 1;
const double = (n: number) => n * 2;
const toString = (n: number) => String(n);

// use them by nesting (right-to-left)
const result1 = toString(double(increment(3))); // increment(3)=4, double(4)=8, toString(8)="8"
// console.log(result1); // "8"
assert.equal(result1, '8');

// pipe takes a value and a list of functions
const pipe =
  (...fns: Array<(x: any) => any>) =>
  (value: any) =>
    fns.reduce((acc, fn) => fn(acc), value);

const pipeline = pipe(
  increment, // 3 → 4
  double, // 4 → 8
  toString // 8 → "8"
);

assert.equal(pipeline(10), 22);

type NextFn<T> = (value: T) => void;
type ErrorFn = (err: any) => void;
type CompleteFn = () => void;

export interface Observer<T> {
  next: NextFn<T>;
  error?: ErrorFn;
  complete?: CompleteFn;
}

export interface Subscription {
  unsubscribe(): void;
}

type Operator<T, U> = (sourceObservable: Observable<T>) => Observable<U>;

export class Observable<T> {
  constructor(
    private _subscribeFn: (observer: Observer<T>) => void | (() => void)
  ) {}

  subscribe(observer: Observer<T>): Subscription {
    const cleanup = this._subscribeFn(observer);
    return {
      unsubscribe: () => {
        if (cleanup) cleanup();
      },
    };
  }

  // pipe applies a sequence of Operator functions to this Observable
  pipe<U>(...operators: Array<Operator<any, any>>): Observable<U> {
    // apply them left-to-right: the first operator receives 'this',
    // the next operator receives the result of the previous, and so on.
    return operators.reduce(
      (obs: Observable<any>, operator: Operator<any, any>) => operator(obs),
      this as Observable<any>
    ) as Observable<U>;
  }
}

// --- operator creators (map / filter) ---
export const map =
  <T, U>(fn: (v: T) => U): Operator<T, U> =>
  (source: Observable<T>) =>
    new Observable<U>((observer) => {
      const sub = source.subscribe({
        next: (v) => observer.next(fn(v)),
        error: (err) => observer.error && observer.error(err),
        complete: () => observer.complete && observer.complete(),
      });

      return () => sub.unsubscribe();
    });

export const filter =
  <T>(predicate: (v: T) => boolean): Operator<T, T> =>
  (source: Observable<T>) =>
    new Observable<T>((observer) => {
      const sub = source.subscribe({
        next: (v) => {
          try {
            if (predicate(v)) observer.next(v);
          } catch (err) {
            observer.error && observer.error(err);
          }
        },
        error: (err) => observer.error && observer.error(err),
        complete: () => observer.complete && observer.complete(),
      });

      return () => sub.unsubscribe();
    });

// --- tests for Observable.pipe and operators ---
const numbers$ = new Observable<number>((observer) => {
  observer.next(1);
  observer.next(2);
  observer.next(3);
  observer.complete && observer.complete();
  return () => {};
});

// 1) increment then double: 1->2->4, 2->3->6, 3->4->8
const out1: number[] = [];
numbers$.pipe<number>(map(increment), map(double)).subscribe({
  next: (v: number) => out1.push(v),
});
assert.deepEqual(out1, [4, 6, 8]);

// 2) filter odd numbers then double: keep 1 and 3 -> 2 and 6
const out2: number[] = [];
numbers$
  .pipe<number>(
    filter((x) => x % 2 === 1),
    map(double)
  )
  .subscribe({
    next: (v: number) => out2.push(v),
  });
assert.deepEqual(out2, [2, 6]);

// 3) no operators should return the same observable (identity)
const out3: number[] = [];
numbers$.pipe<number>().subscribe({ next: (v: number) => out3.push(v) });
assert.deepEqual(out3, [1, 2, 3]);
