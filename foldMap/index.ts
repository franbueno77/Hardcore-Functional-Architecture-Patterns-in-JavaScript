import { List } from 'immutable-ext';

interface ComplexOperation {
    getResult: () => number;
    clear: () => ComplexOperation;
    sum: (y: number) => ComplexOperation;
    sub: (y: number) => ComplexOperation;
    prod: (y: number) => ComplexOperation;
    concat: (other: ComplexOperation) => ComplexOperation;
}

const complexOperation2 = (x: number): ComplexOperation => {
    return {
        getResult: () => x,
        clear: () => complexOperation2(0),
        sum: (y: number) => complexOperation2(x + y),
        sub: (y: number) => complexOperation2(x - y),
        prod: (y: number) => complexOperation2(x * y),
        concat: (other: ComplexOperation) =>
            complexOperation2(x + other.getResult()),
    };
};

complexOperation2.empty = () => complexOperation2(0);

const lists = List([1, 2]).foldMap(
    (x: number) => complexOperation2(x).sum(2),
    complexOperation2.empty(),
);

console.log('lists: ');
console.log(lists.getResult()); // 3
