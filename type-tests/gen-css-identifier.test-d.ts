// Type tests for ../index.d.ts (compile-only, never executed).
// Style: Equal/Expect identity checks for inference + `@ts-expect-error` for negative
// cases. An unused `@ts-expect-error` is itself an error (TS2578), so stale negatives
// fail the build. Run: make test_types

import Generator, { GenCssIdentifierError } from '@ignis-web/gen-css-identifier';

type Equal<A, B> =
  (<T>() => T extends A ? 1 : 2) extends (<T>() => T extends B ? 1 : 2) ? true : false;
type Expect<T extends true> = T;

function positive(): void {
  // ===== constructor =====
  const gen0 = new Generator();
  const genStr = new Generator('abcd');
  const genArr = new Generator(['a', 'b', 'c', 'd']);
  const genOpts = new Generator('abcd', { prefix: 'p-' });
  const genOptsNs = new Generator('abcd', { notStartsWith: 'ab' });
  const genOptsNsArr = new Generator('abcd', { notStartsWith: ['a', 'b'] });
  const genAllOpts = new Generator('abcd', { prefix: 'p-', notStartsWith: ['a'] });
  const gens: Generator[] = [gen0, genStr, genArr, genOpts, genOptsNs, genOptsNsArr, genAllOpts];
  void gens;

  // ===== next =====
  const next = genStr.next();
  type _next = Expect<Equal<typeof next, string>>;

  // ===== except ===== chainable, returns this
  const chained = genStr.except('ga').except(['ab', 'cd']);
  type _except = Expect<Equal<typeof chained, Generator>>;

  // ===== getFor ===== stable mapping
  const forKey = genStr.getFor('key');
  type _getFor = Expect<Equal<typeof forKey, string>>;

  // ===== require() shape =====
  const required = require('@ignis-web/gen-css-identifier') as typeof Generator;
  const err: GenCssIdentifierError = new required.GenCssIdentifierError('boom');
  type _requireErr = Expect<Equal<typeof err, GenCssIdentifierError>>;

  // ===== error class =====
  const genErr = new GenCssIdentifierError('boom');
  type _errName = Expect<Equal<typeof genErr.name, string>>;
  const asError: Error = genErr;
  void asError;

  // ===== instanceof =====
  try {
    new Generator([]);
  } catch (e) {
    if (e instanceof GenCssIdentifierError) {
      type _caught = Expect<Equal<typeof e, GenCssIdentifierError>>;
    }
  }
}

function negative(): void {
  // alphabet must be string | string[] | omitted
  // @ts-expect-error alphabet cannot be a number
  new Generator(42);
  // @ts-expect-error alphabet cannot be a boolean
  new Generator(true);
  // @ts-expect-error alphabet array must contain strings
  new Generator([1, 2]);

  // options
  // @ts-expect-error prefix must be a string
  new Generator('ab', { prefix: 5 });
  // @ts-expect-error notStartsWith must be string | string[]
  new Generator('ab', { notStartsWith: 5 });
  // @ts-expect-error notStartsWith array must contain strings
  new Generator('ab', { notStartsWith: [1] });
  // @ts-expect-error unknown option is rejected
  new Generator('ab', { foo: 'bar' });

  // methods
  const gen = new Generator();
  // @ts-expect-error except takes string | string[]
  gen.except(1);
  // @ts-expect-error getFor key must be a string
  gen.getFor(42);
  // @ts-expect-error next() returns string, not number
  const bad: number = gen.next();

  // error class
  // @ts-expect-error GenCssIdentifierError extends Error
  const notError: string = new GenCssIdentifierError('boom');
}

void positive;
void negative;
