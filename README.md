# Rust by Principles

Learn Rust through the principles of clean code. Each lesson takes one principle from books such as Clean Code, Refactoring and A Philosophy of Software Design. It shows the principle in Rust, and the same idea in Java, JavaScript, TypeScript and PHP. The course is in English and Chinese.

Site: https://scil.github.io/rust-by-principles/

## What you can do on the site

- Read Rust code next to a language that you know. Your choice of language applies to every page.
- Run the Rust code. The official Rust Playground compiles it.
- Solve each exercise in the browser, from failing tests to passing tests.

The Java, JavaScript, TypeScript and PHP code is there to read. You do not need their compilers.

## Run the Rust code locally

You need only Rust. All commands start in the repository root.

```sh
cargo test -p lesson01-data-vs-objects                # your exercise: red until you solve it
cargo run -p lesson01-data-vs-objects --example messages
cargo test --workspace --all-targets --all-features   # every example and solution
```

## For contributors

CI also tests the comparison code, so every example on the site is correct. To run those checks on your machine, you need Node.js 24, a JDK 17 or later and PHP 8.2 or later:

```sh
cd lessons/01-data-vs-objects/java && javac -d out *.java && java -cp out LessonTest
cd lessons/01-data-vs-objects/js && node --test
cd lessons/01-data-vs-objects/ts && node --test
cd lessons/01-data-vs-objects/php && php lesson_test.php
```

To preview the site:

```sh
pnpm -C site install
pnpm -C site dev
```

## Layout

```text
lessons/<NN-slug>/rust    a Cargo crate: examples/, the exercise in src/, solutions/
lessons/<NN-slug>/java    the same ideas in Java, with LessonTest.java
lessons/<NN-slug>/js      ... in JavaScript, with node:test
lessons/<NN-slug>/ts      ... in TypeScript, with node:test
lessons/<NN-slug>/php     ... in PHP, with lesson_test.php
site/                     the Astro Starlight site; it imports the lesson files
docs/resources.md         sources, and what their licenses allow
```

The site imports every code example from `lessons/`. There is no second copy of the code, and CI tests each example before it goes live.

## License

The repository has two licenses:

| What | License | File |
|---|---|---|
| Code: everything under `lessons/`, the site source under `site/` (except `site/src/content/`), the CI workflow | MIT | [LICENSE](LICENSE) |
| Text: the lesson pages under `site/src/content/`, and `docs/` | CC BY 4.0 | [LICENSE-CC-BY-4.0](LICENSE-CC-BY-4.0) |

If you keep the MIT notice, you can copy and change the code freely. You can also copy, translate and adapt the text, for any use. For the text, credit "Rust by Principles" and link to https://github.com/scil/rust-by-principles. Code blocks inside the lesson pages come from `lessons/`, so they are MIT.
