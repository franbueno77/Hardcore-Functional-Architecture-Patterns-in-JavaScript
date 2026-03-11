import { Id, Task, Either } from '../lib/types.ts';

const { Left, Rigth } = Either;

interface ComplexOperation {
    getResult: () => number;
    clear: () => ComplexOperation;
    sum: (y: number) => ComplexOperation;
    sub: (y: number) => ComplexOperation;
    prod: (y: number) => ComplexOperation;
    concat: (other: ComplexOperation) => ComplexOperation;
}

const complexOperation = (x: number) => {
    return {
        getResult: () => x,
        clear: () => complexOperation(0),
        sum: (y: number) => complexOperation(x + y),
        sub: (y: number) => complexOperation(x - y),
        prod: (y: number) => complexOperation(x * y),
        concat: (other:ComplexOperation) => complexOperation(x + other.getResult()),
    };
};

const operationResultWithClear = complexOperation(3)
    .sum(3)
    .clear()
    .sub(2)
    .getResult();

console.log('operationResultWithClear: ');
console.log(operationResultWithClear);

 const idResult = Id.of(complexOperation(2)).concat(Id.of(complexOperation(3)))

 console.log('idResult: ')
  console.log(idResult.extract().getResult()); // 5

  const withoutId = complexOperation(2).concat(complexOperation(2)).getResult()

  console.log('withoutId: ')
  console.log(withoutId)




  