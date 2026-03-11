const complexOperation = (x: number) => {
    return {
        getResult: () => x,
        clear: () => complexOperation(0),
        sum: (y: number) => complexOperation(x + y),
        sub: (y: number) => complexOperation(x - y),
        prod: (y: number) => complexOperation(x * y),
    };
};

const operationResultWithClear = complexOperation(3)
    .sum(3)
    .clear()
    .sub(2)
    .getResult();

console.log('operationResultWithClear: ');
console.log(operationResultWithClear);

// ! using reduce
const reduceResult = [1, 2, 3, 4]
    .map(complexOperation)
    .reduce((acc, n) => acc.sum(n.getResult()))
    .sub(3)
    .getResult();

console.log('reduceResult: ');
console.log(reduceResult);
