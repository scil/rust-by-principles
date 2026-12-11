# Course design

The decisions behind Rust by Principles, and the reason for each. The owner made these decisions on 2026-12-09 and 2026-12-10. Change a decision here first, then change the code.

## Idea

The course teaches Rust principle-first. Each lesson starts from a programming principle that the reader already knows from another language. Then it shows the Rust feature that serves or enforces that principle. Many rules that Java only asks for, the Rust compiler enforces: side effects become `&` against `&mut`, error handling becomes `Result` and `?`, hidden dependencies become types. That contrast explains why a Rust feature exists.

## Audience and languages

- Readers know at least one of Java, JavaScript, TypeScript or PHP. Each lesson shows the same idea in all four, next to Rust. The reader picks one comparison language, and the site remembers it on every page.
- The site is in English and Chinese. The Chinese pages are written for Chinese readers, with the terms of the Chinese Rust book (kaisery.github.io/trpl-zh-cn).
- Only Rust runs. It is a Rust course, so the comparison languages are for reading. The reader installs Rust and nothing else.

## Platform

- Public repository github.com/scil/rust-by-principles, site on GitHub Pages: https://scil.github.io/rust-by-principles/
- Everything works on the web page: read, run Rust, solve exercises. A reader can also clone the repository and run every lesson with their own Rust.
- Astro Starlight builds the site, because it has built-in i18n and is easy to extend with components.
- The official Rust Playground (`POST https://play.rust-lang.org/execute`) compiles Rust from the page. It accepts calls from any site. It has no network and 512 MB of memory. It has only the crates that `GET /meta/crates` lists: the top 100 crates plus a few. Tokio, serde, thiserror and anyhow are there. Axum is not.
- A Rust compiler inside the browser (wasm-rustc, rubrc) is a later experiment only. These projects are young, and they need COOP/COEP headers that GitHub Pages cannot send.

## Content sources

- Principles come from Clean Code first. Later lessons add Refactoring, A Philosophy of Software Design and Test-Driven Development by Example. They also add Tidy First?, Working Effectively with Legacy Code, Domain Modeling Made Functional and The Pragmatic Programmer. `docs/resources.md` lists the online companions and their licenses.
- The authors read and learn from every source, whatever its license. The authors write every sentence and every example themselves. Even MIT sources only teach. They are not copied.
- Examples come from current, real work: AI agents and tool calls, LLM message streams, HTTP APIs, CLI tools, rate limiters, feature flags, payments, observability, local-first sync.
- Each lesson shows well-known Rust projects that apply the principle, with a link to the item on docs.rs or in the source.
- Case-study libraries are mature and widely used. Web: Axum (with tower and tokio). Desktop: Tauri and egui. Others: serde, clap, ripgrep, anyhow, thiserror.
- WishCall (github.com/scil/wishcall) is AI-written Rust by the same owner. Its real code serves as smell examples, with the refactored version next to it. The owner allowed direct use.

## Axum and other crates outside the Playground

Axum code still appears in lessons. The page shows a runnable model of the idea with no dependencies, for example a small `IntoResponse` trait. The real Axum version is in the lesson crate's `examples/`. It calls the router with `tower::ServiceExt::oneshot`, with no network, so `cargo test` runs it locally and in CI.

## Testing

CI tests the code of a lesson in one language only when that code changed since its last pass. `scripts/ci-pass.sh` keeps a pass marker per lesson and language in the Actions cache, named after a hash of the tested files. A push that changes only documentation runs no CI. A manual run with the `force` input tests everything, for example after a new Rust release. Before a push, the authors do not repeat those tests locally: CI is the check.

## Design

The visual design is original: lively, modern, with smooth motion. The motion rules follow Emil Kowalski's animation skills (github.com/emilkowalski/skills, MIT). `.claude/skills/rbp-lessons/references/design.md` holds the rules.

## Licenses

Code is MIT (`LICENSE`): everything under `lessons/`, the site source, the CI workflow. Text is CC BY 4.0 (`LICENSE-CC-BY-4.0`): the lesson pages under `site/src/content/` and `docs/`.

## Roadmap

The order follows what Rust needs first. Ownership comes early.

| # | Principle | Rust concept |
|---|---|---|
| 1 | Data structures and objects (done) | `enum` + `match` against `trait` + `impl`, default methods, `dyn` |
| 2 | Meaningful names | modules, newtype pattern |
| 3 | Function arguments | ownership, move, `&`, `&mut` |
| 4 | Have no side effects | immutability by default, `&mut` as a visible promise |
| 5 | Error handling | `Option`, `Result`, `?`, `From` |
| 6 | Make logical dependencies physical | newtypes, illegal states unrepresentable |
| 7 | Single responsibility | `impl` blocks, modules, `pub(crate)` |
| 8 | Separate construction from use | builder, generics against `dyn Trait`, wiring in `main` |
| 9 | Boundaries | wrap a third-party crate behind your own trait |
| 10 | Unit tests and TDD | `#[test]`, `cargo test`, compile error as the first red |
| 11 | Do not repeat yourself | generics, trait bounds, iterators, `macro_rules!` |
| 12 | Comments | `///` docs, doctests |
| 13 | Concurrency | `Send`, `Sync`, `Arc`, `Mutex`, channels |
| 14 | Lifetimes | a reference cannot outlive its owner |
| 15 | Smells and heuristics | Clippy lints as review |
| 16 | Successive refinement | rebuild a command-line parser step by step |
