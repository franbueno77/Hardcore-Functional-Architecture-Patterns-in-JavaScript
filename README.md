# Hardcore Functional Architecture Patterns in JavaScript

Personal notes and exercises from the course **Hardcore Functional Architecture Patterns in JavaScript** (Frontend Masters). Each lesson lives in its own folder as `index.ts`.

---

## How to run a lesson

```bash
npx tsx <lessonName>/index.ts
```

TypeScript cannot run directly in the terminal — Node.js is the runtime that executes it. `tsx` acts as a wrapper that transpiles TypeScript to JavaScript in memory using `esbuild`, then passes it to Node.js for execution. No `.js` files are written to disk.

> Note: `tsx` does not perform type checking. It only strips TypeScript annotations and runs the result. Use `npx tsc` if you need type validation.

### Other scripts

```bash
npm run lint     # check TypeScript errors with ESLint
npm run format   # auto-format all files with Prettier
```

---

## Lessons

### 1. creatingSemigroupDataTypes

```bash
npx tsx creatingSemigroupDataTypes/index.ts
```

Introduction to Semigroups: data types that implement a `concat` method to combine values. Explores building a custom Semigroup wrapper around a number with a chainable API.

---

### 2. definingEmptyIdentity

```bash
npx tsx definingEmptyIdentity/index.ts
```

Introduces the concept of identity (empty) in Monoids — extending Semigroups with a neutral element. Builds a `complexOperation` wrapper that supports chaining (`sum`, `sub`, `prod`, `clear`) and explores how `reduce` works over an array of wrapped values.
