---
name: rbp-lessons
description: How to write a Rust by Principles lesson. Use before adding or changing a lesson (its code in `lessons/` or its pages in `site/src/content/docs/`), an exercise, or a site component, style or animation.
---

# Writing a lesson

`docs/course-design.md` holds the decisions and their reasons, and the roadmap. `docs/resources.md` holds the sources and their license tiers. Read both before a new lesson. For a site component, style or animation, also read [references/design.md](references/design.md).

## Steps for a new lesson

1. **Pick the principle and the Rust concept.** Take the next row of the roadmap in `docs/course-design.md`. Read what the sources in `docs/resources.md` say about it, all tiers, link-only ones too. Done when you can state the principle in two sentences, in your own words, and name the one Rust concept it teaches.
2. **Pick a current example.** Use one domain from real, current work (AI agents, LLM streams, HTTP APIs, CLI tools, rate limiters, payments, observability). Done when one domain carries the bad version, the Rust version and the exercise.
3. **Find Rust in the wild.** Find three to six well-known Rust items that apply the principle. Check each name on docs.rs or in the source, and keep the link. Look in WishCall for a real smell or a real good case. Done when every card has a verified link.
4. **Write the code**, following the conventions below. Done when `cargo test --workspace --all-targets --all-features` passes, the plain `cargo test -p <crate>` is red on the exercise, and each comparison language has its test file.
5. **Write the English page, then the Chinese page.** Use the page structure below. Done when both pages build with `pnpm -C site build`.
6. **Check in the browser.** Start the site, then click Run and Test on every Rust pane, and run the exercise red then green. Done when every button gives the expected output.
7. **Commit and push.** CI tests the changed lesson code in all five languages and deploys. Done when the CI run on the push is green.

## Page structure

Every lesson page has these parts, in this order. The components are in `site/src/components/`.

1. `<Principle source="...">`: the principle in one or two sentences, your own words, with the book and chapter.
2. A short story in the chosen domain: which two changes or forces meet.
3. The bad version: `<Compare lesson name langs={[]} />` shows Rust alone.
4. The Rust version and the Rust concept it teaches: `<Compare lesson name />` with all four comparison languages. Name what each comparison language lacks or does differently.
5. An explanation component when a picture helps, for example `<ChangeMatrix />`.
6. "Rust in the wild": `<WildGrid>` with one `<Wild project item kind href>` card per item.
7. `<Counterpoint>`: experts who disagree, summarized and linked. If nobody disagrees, leave it out.
8. "Exercise": the task, then `<Exercise lesson />`, then the local `cargo test -p` command.
9. "Terms" and "Check yourself": three to five key terms, and three short questions on the lesson.

Front matter: `title`, `description`, `tableOfContents: false`, `sidebar.order` = the lesson number. The Chinese page lives at the same path under `zh-cn/`, written for Chinese readers. Code blocks come from the lesson files, so both pages share them.

## Code conventions

The lesson folder is `lessons/NN-slug/`. An example has the same file name in every language, so `<Compare name="messages">` finds `messages.rs`, `Messages.java`, `messages.js`, `messages.ts` and `messages.php`. The site imports these files, and the pages hold no copy of the code (single source).

- `rust/`: a workspace member named `lessonNN-slug`, edition 2024. Each example is `examples/<name>.rs` with a `main` that prints, and a `#[cfg(test)] mod tests` at the end. The page collapses the test module. A Playground example uses only crates from the Playground list. A real-crate version (Axum and the like) is a separate example that runs locally and in CI, with no network.
- `java/`: Java 17. Classes nest inside one public class per file. `LessonTest.java` checks with a plain `main`, run by `javac -d out *.java && java -cp out LessonTest`.
- `js/`: ES modules, `package.json` with `"type": "module"`, tests in `lesson.test.js` with `node:test`.
- `ts/`: erasable syntax only, so Node 24 runs it without a build. `tsconfig.json` is strict. Tests in `lesson.test.ts` with `node:test`, imports with the `.ts` extension.
- `php/`: PHP 8.2+, `declare(strict_types=1)`. Each file runs its demo only when called directly. `lesson_test.php` checks with a plain `check()` function.
- Comments in code are English. A comment says why, or what the reader must notice.

## Exercise conventions

The exercise starts red: a test that does not compile counts as a failing test.

- `rust/src/exercise.rs`: the starting code. Its last three lines include the tests, and each ends with `// @local-only`, so the page drops them.
- `rust/src/exercise_tests.rs`: the tests, starting with `use super::*;`. The page appends them inside `mod tests { }`.
- `rust/solutions/exercise.rs`: one solution, including the tests with `#[path = "../src/exercise_tests.rs"]`.
- `rust/src/lib.rs`: `#[cfg_attr(feature = "solution", path = "../solutions/exercise.rs")] pub mod exercise;`, and `Cargo.toml` declares `solution = []`. CI tests with `--all-features`, so it tests the solution.
