import { Id, Task, Either } from '../lib/types.ts';

const { Left, Right } = Either;

const res = Left('hello').concat(Right('cr'));

res.fold(console.log, console.log);

const multiplicar = (x) => Task.of(x * 10);
const resReverse = Right(2).traverse(Task.of, multiplicar);

console.log('resReverse: ');


resReverse.fork(
    (err) => console.log('error:', err),
    (result) => result.fold(console.log, console.log),
);



const resTask = Task.of(['hello']).concat(Task.rejected(' cruel world'))


console.log('resTask: ')

resTask.fork(console.log, console.log)
