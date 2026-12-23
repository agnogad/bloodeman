# Bloodeman

**A JavaScript engine written in the Blood language — a port of Lumen.**

[Lumen](https://github.com/lucid-softworks/lumen) (Rust, 0.1.12) is ported to
[Blood](https://github.com/anomalyco/blood). This repository contains the first
working slice: a single-package engine plus a small CLI that runs a script file,
`-e` code, or standard input.

## Status (honest summary)

Lumen is about **389,000 lines of Rust** with 53,400 test262 tests. It has three
tiers (tree-walking interpreter, bytecode VM, ARM64/x86-64 JIT), Intl/Temporal,
modules, and Node/Web APIs. This repository does **not** copy all of that.

What exists now: a **tree-walking JavaScript engine** (~5,400 lines of Blood),
files that follow Lumen's engine names (`token`, `lexer`, `ast`, `parser`,
`value`, `vm`, `builtins`), a CLI, and 14 Blood tests. The full mapping and the
list of missing parts are in [PORTING.md](PORTING.md).

## Build and run

Requires Blood 0.0.20 (`blood --version`).

```sh
cd bloodeman

blood test                 # 14 tests
blood build bloodeman_cli.main -o bin/bloodeman
./bin/bloodeman examples/hello.js
./bin/bloodeman -e 'console.log(1 + 2 * 3)'
echo 'console.log("from stdin")' | ./bin/bloodeman
./bin/bloodeman -v
```

The `--tier=interp|bytecode|jit` flag is accepted for Lumen compatibility. The
engine has one tier, so the flag is ignored.

## Supported JavaScript

- **Values:** `undefined`, `null`, boolean, IEEE-754 number, UTF-8 string,
  object, array, function, error object.
- **Expressions:** all arithmetic, comparison, bitwise and logical operators,
  `??`, `**`, ternary `?:`, comma, assignment and compound assignment,
  `++`/`--`, `typeof`, `void`, `delete`, `in`, `instanceof`, member access,
  calls, `new`, `this`.
- **Statements:** `var`/`let`/`const`, blocks, `if/else`, `while`, `do/while`,
  `for`, `for..of`, `for..in`, `switch` (with fallthrough), `break`, `continue`,
  `return`, `throw`, `try/catch/finally`, function declarations.
- **Functions:** parameters, `arguments`, closures, arrow functions, named
  function expression recursion, constructor functions with `new`, `.prototype`
  chains, `call`/`apply`.
- **Built-ins:** `console.*` (output is collected, the CLI writes it), `Math.*`,
  `JSON.parse` and `JSON.stringify`, `Object.keys/values/entries/assign/create/hasOwn/freeze/seal`,
  `Array.isArray/from/of`, `String.fromCharCode/fromCodePoint`,
  `Number.isNaN/isFinite/isInteger/parseInt/parseFloat`, `parseInt`, `parseFloat`,
  `isNaN`, `isFinite`, `Error`/`TypeError`/`RangeError`/`ReferenceError`/`SyntaxError`,
  and the `String`, `Number`, `Boolean`, `Array`, `Object` call forms.
- **Methods:** string (`charAt`, `charCodeAt`, `codePointAt`, `at`, `indexOf`,
  `lastIndexOf`, `includes`, `startsWith`, `endsWith`, `slice`, `substring`,
  `substr`, `toUpperCase`, `toLowerCase`, `trim*`, `split`, `replace`,
  `replaceAll`, `repeat`, `padStart`, `padEnd`, `concat`, `toString`, `valueOf`);
  array (`push`, `pop`, `shift`, `unshift`, `join`, `slice`, `splice`, `indexOf`,
  `lastIndexOf`, `includes`, `forEach`, `map`, `filter`, `reduce`, `reduceRight`,
  `find`, `findIndex`, `findLast`, `some`, `every`, `reverse`, `concat`, `sort`,
  `flat`, `at`, `fill`, `toString`); number (`toString(radix)`, `toFixed`,
  `valueOf`); boolean (`toString`, `valueOf`); object (`toString`,
  `hasOwnProperty`, `valueOf`).
- **Syntax details:** template literals (`` `a${x}b` ``), comments, `0x`/`0b`/`0o`
  numbers, escape sequences, ASI (automatic semicolon insertion).

## Known limits

Classes (`class`), `async`/`await`, generators (`function*`), `RegExp`, `BigInt`,
`Symbol`, `Proxy`/`Reflect`, `Intl`, `Temporal`, ES modules, destructuring,
spread (`...`), default parameters, getters/setters, `eval`, `bind`, typed
arrays, `Map`/`Set`, real `let` block scope, bytecode/JIT, and the Node/Web/TLS/
event-loop packages are **not present yet**. `Math.random` is deterministic
(fixed seed). Details: [PORTING.md](PORTING.md).

## License and attribution

Lumen is licensed under MIT (lucid-softworks/lumen). This port is distributed
under the same license. Lumen is the design and behavior reference.
