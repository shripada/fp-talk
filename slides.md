<div style="max-width:720px; border: 2px solid #3a86ff; border-radius: 12px; padding: 20px; background:
<h2 style="margin-top: 0; color: #4cc9f0;">■ Concept of <code>pipe</code></h2>
<p style="font-size: 17px;">
The <strong>pipe</strong> function takes an <em>initial value</em> and a sequence of
<strong>unary functions</strong> (functions that accept exactly one argument). It runs them in order
</p>
<ul style="list-style: none; padding-left: 0; font-size: 16px;">
<li>➡■ Passes the initial value into the first function.</li>
<li>➡■ Sends the output of each function into the next.</li>
<li>➡■ Produces the final result from the last function in the chain.</li>
</ul>
<p style="font-weight: bold; font-size: 17px; color: #a29bfe;">
■ <code>pipe</code> expresses left ➜ right data flow.
</p>
</div>
<div style="max-width:720px; border: 2px solid #3a86ff; border-radius: 12px; padding: 20px; background:
<h2 style="margin-top: 0; color: #4cc9f0;">■ Example: <code>pipe</code> in TypeScript</h2>
<pre style="background:#0b1623; padding:15px; border-radius:10px; font-size:15px; overflow-x:auto; col
<code>
// pipe implementation
const pipe = &lt;T, R&gt;(value: T, ...fns: Array&lt;(arg: any) =&gt; any&gt;): R => {
return fns.reduce((v, fn) => fn(v), value);
};
const double = (x: number) => x * 2;
const increment = (x: number) => x + 1;
const square = (x: number) => x * x;
const result = pipe(3, double, increment, square);
console.log(result); // 64
</code>
</pre>
<p style="font-weight: bold; font-size: 17px; color: #a29bfe;">
■ Flow: <code>3 → double → increment → square</code>
</p>
</div>
<div style="max-width:720px; border: 2px solid #3a86ff; border-radius: 12px; padding: 20px; background:
<h2 style="margin-top: 0; color: #4cc9f0;">■ Concept of <code>compose</code></h2>
<p style="font-size: 17px;">
The <strong>compose</strong> function builds a new function by chaining unary functions
from <strong>right ➜ left</strong>. No value is provided until the composed function is called.
</p>
<ul style="list-style: none; padding-left: 0; font-size: 16px;">
<li>➡■ <code>compose(f, g, h)</code> creates a function that runs <code>f(g(h(x)))</code>.</li>
<li>➡■ Useful for creating reusable function pipelines.</li>
<li>➡■ Mirrors mathematical composition (<code>f ■ g ■ h</code>).</li>
</ul>
<p style="font-weight: bold; font-size: 17px; color: #a29bfe;">
■ <code>compose</code> expresses right ➜ left function-building.
</p>
</div>
<div style="max-width:720px; border: 2px solid #3a86ff; border-radius: 12px; padding: 20px; background:
<h2 style="margin-top: 0; color: #4cc9f0;">■ Example: <code>compose</code></h2>
<pre style="background:#0b1623; padding:15px; border-radius:10px; font-size:15px; overflow-x:auto; col
<code>
// compose implementation
const compose = &lt;R&gt;(...fns: Array&lt;(arg: any) =&gt; any&gt;) => {
return (value: R) => fns.reduceRight((v, fn) => fn(v), value);
};
const double = (x: number) => x * 2;
const increment = (x: number) => x + 1;
const square = (x: number) => x * x;
const process = compose(square, increment, double);
console.log(process(3)); // 64
</code>
</pre>
<p style="font-weight: bold; font-size: 17px; color: #a29bfe;">
■ Flow: <code>3 → double → increment → square</code>
(but written <code>compose(square, increment, double)</code>)
</p>
</div>
<div style="max-width:720px; border: 2px solid #3a86ff; border-radius: 12px; padding: 20px; background:
<h2 style="margin-top: 0; color: #4cc9f0;">■■ <code>pipe</code> vs <code>compose</code></h2>
<ul style="font-size: 16px; list-style: none; padding-left: 0;">
<li>■ <strong>pipe</strong>: Left ➜ Right data flow</li>
<li>■ <strong>compose</strong>: Right ➜ Left function composition</li>
<li>■ Both can express the same logic</li>
<li>■ Choose based on readability or mathematical clarity</li>
</ul>
<pre style="background:#0b1623; padding:15px; border-radius:10px; font-size:15px; overflow-x:auto; col
<code>
// pipe: functions applied on data left to right
pipe(double, increment, square)(3);
// compose: right to left -- close to mathematics
compose(square, increment, double)(3);
</code>
</pre>
</div>
<div style="max-width:720px; border: 2px solid #3a86ff; border-radius: 12px; padding: 20px; background:
<h2 style="margin-top: 0; color: #4cc9f0;">■ RxJS: Observable</h2>
<p style="font-size: 17px;">
An <strong>Observable</strong> is a lazy, push-based data stream.
It emits values over time, and subscribers react to those values as they arrive.
</p>
<ul style="font-size: 16px; list-style: none; padding-left: 0;">
<li>■ Produces values asynchronously.</li>
<li>■ Can emit multiple values over time.</li>
<li>■ Supports powerful operators like <code>map</code>, <code>filter</code>, <code>take</code>.</li
</ul>
<pre style="background:#0b1623; padding:15px; border-radius:10px; font-size:15px; overflow-x:auto; col
<code>
import { Observable } from 'rxjs';
const obs = new Observable(sub => {
sub.next(1);
sub.next(2);
sub.next(3);
sub.complete();
});
obs.subscribe({
next: v => console.log('value:', v),
complete: () => console.log('done'),
});
</code>
</pre>
<p style="font-weight: bold; font-size: 17px; color: #a29bfe;">
■ Observables = asynchronous streams you can transform with operators.
</p>
</div>
<div style="max-width:720px; border: 2px solid #4cafef; border-radius: 12px; padding: 20px; background:
<h2 style="margin-top: 0; color: #4fc3f7;">■■ Observer in RxJS</h2>
<p style="font-size: 17px; color:#c9d1d9;">
An <strong>Observer</strong> is a plain object that defines how to respond to the three types of not
</p>
<h3 style="color: #9cdcfe; font-size: 18px;">■ It consists of three optional handlers:</h3>
<ul style="list-style: none; padding-left: 0; font-size: 16px; color:#e6edf3;">
<li>■ <strong>next(value)</strong> — receives each emitted value</li>
<li>■ <strong>error(err)</strong> — handles errors (stream ends)</li>
<li>■ <strong>complete()</strong> — called when the stream finishes</li>
</ul>
<pre style="background:#161b22; padding:15px; border-radius:10px; font-size:15px; overflow-x:auto; col
<code>
// An Observer object
const observer = {
next: (v) => console.log('Value:', v),
error: (e) => console.error('Error:', e),
complete: () => console.log('Done!')
};
</code>
</pre>
<p style="font-weight: bold; font-size: 17px; color: #a78bfa;">
■ Observers tell <em>how to react</em> to values, errors, and completion signals from an Observable.
</p>
</div>
<div style="max-width:720px; border: 2px solid #3a3f4b; border-radius: 12px; padding: 22px; background:
<h2 style="margin-top: 0; color: #79c0ff;">■■ RxJS Operators</h2>
<p style="font-size: 17px; color:#c9d1d9;">
<strong>Operators</strong> in RxJS are pure functions that enable you to transform, filter, combine,
They are unary functions that return a <em>new Observable</em> from a given observable.
</p>
<h3 style="color: #ffa657; font-size: 18px;">■ What Operators Do</h3>
<ul style="list-style: none; padding-left: 0; font-size: 16px; color:#c9d1d9;">
<li>■■ <strong>Transform</strong> values (<code>map</code>, <code>pluck</code>, <code>scan</code>)</
<li>■ <strong>Filter</strong> emissions (<code>filter</code>, <code>take</code>, <code>debounceTime<
<li>■ <strong>Combine</strong> streams (<code>merge</code>, <code>combineLatest</code>, <code>switch
<li>■ <strong>Control timing</strong> (<code>delay</code>, <code>throttleTime</code>, <code>interval
<li>■■ <strong>Flatten</strong> higher–order streams (<code>concatMap</code>, <code>switchMap</code>
</ul>
<p style="font-weight: bold; font-size: 17px; color: #d2a8ff;">
■ Operators are the core of RxJS — they let you build powerful async pipelines declaratively.
</p>
</div>
<div style="max-width:720px; border: 2px solid #3a3f44; border-radius: 12px; padding: 20px; background:
<h2 style="margin-top: 0; color: #4fc1ff;">■ <code>pipe()</code> on Observables in RxJS</h2>
<p style="font-size: 17px;">
In RxJS, <strong><code>pipe()</code></strong> is used to apply a chain of operators to an Observable
Each operator transforms the stream of values and returns a new Observable.<br><br>
It enables clean, declarative, left-to-right composition of async or event-based logic.
</p>
<pre style="background:#1e1e1e; padding:15px; border-radius:10px; border:1px solid #3a3f44; font-size:
<code>
import { of } from 'rxjs';
import { map, filter } from 'rxjs/operators';
const numbers$ = of(1, 2, 3, 4, 5);
const processed$ = numbers$.pipe(
filter(n => n % 2 === 1), map(n => n * 10) // keep odd numbers
// transform values
);
processed$.subscribe(x => console.log(x));
// Output: 10, 30, 50
</code>
</pre>
<p style="font-weight: bold; font-size: 17px; color: #c586c0;">
■ <code>pipe()</code> turns operator chaining into a readable, functional dataflow.
</p>
</div>
## References
- [JavaScript The Good Parts by Douglas Crockford](https://www.amazon.in/Javascript-Good-Parts-D-Crockfo
- [Functional Programming in JavaScript, by Luis Atencio](https://www.manning.com/books/functional-progr
- [Composing Software By Eric Elliot](https://www.amazon.in/Composing-Software-Exploration-Programming-C
- [Structure and interpretation of computer programs](https://www.amazon.in/Structure-Interpretation-Com
- [RxJS official documentation](https://rxjs.dev/guide/overview)
- [RxJS for beginners](https://blog.angular-university.io/functional-reactive-programming-for-angular-2-
