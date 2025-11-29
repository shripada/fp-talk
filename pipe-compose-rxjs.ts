import assert from 'assert';

const double = (x) => x * 2;
const addOne = (x) => x + 1;

// Manually composing two functions:
const doubleThenAddOne = (x) => addOne(double(x));

console.log(doubleThenAddOne(3)); // 7
assert.equal(doubleThenAddOne(3), 7);
