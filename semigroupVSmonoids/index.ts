// A Semigroup only needs concat — a way to combine two values of the same type
const stringSemigroup = (x: string) => ({
    concat: (other: string) => x + other,
});

const s1 = stringSemigroup('hello ').concat('world');
console.log('Semigroup:', s1); // "hello world"

// A Monoid is a Semigroup + an empty (identity) value
// empty + x = x and x + empty = x
const stringMonoid = (x: string) => ({
    concat: (other: string) => x + other,
});
stringMonoid.empty = () => stringMonoid('');

const m1 = stringMonoid('hello ').concat('world');
const m2 = stringMonoid('hello ').concat(stringMonoid.empty().concat('world').concat(''));
console.log('Monoid:', m1);         // "hello world"
console.log('Monoid with empty:', m2); // "hello world"

// The key difference: empty lets you safely reduce an empty list
const words = ['hello ', 'world'];
const monoidResult = words.reduce((acc, w) => acc + w, stringMonoid.empty().concat(''));
// Without empty you can't reduce [] safely — a Semigroup has no default start value
console.log('Reduced:', monoidResult); // "hello world"
