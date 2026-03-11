// ! semigroups

const sum = (x: number) => ({
    x,
    concat: (other: { x: number }) => sum(x + other.x),
});

const result = sum(3).concat(sum(5));
console.log('Sum: ');

console.log(result);

// ! product

const product = (x: number) => ({
    x,
    concat: (other: { x: number }) => product(x * other.x),
});

console.log('Product: ');
const result2 = product(3).concat(product(5));
console.log(result2);

// ? custom improvements
const productV2 = (x: number) => ({
    getResult: () => x,
    concat: (other: number) => productV2(x * other),
});

const result3 = productV2(2).concat(2).concat(4).getResult();
console.log('productV2: ');
console.log(result3);

// ? all operations

const operation = (x: number) => {
    return {
        getResult: () => x,
        sum: (y: number) => operation(x + y),
        sub: (y: number) => operation(x - y),
        prod: (y: number) => operation(x * y),
    };
};

const operationResult = operation(3).sum(3).sub(2).getResult();

console.log('operationResult: ')
console.log(operationResult)
