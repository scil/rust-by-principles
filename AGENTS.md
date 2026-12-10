# Agent notes for Rust by Principles

This repository is a public, bilingual (English and Chinese) course. It teaches Rust through programming principles from books such as Clean Code, Refactoring and A Philosophy of Software Design. Each lesson shows the same idea in Rust, Java, JavaScript, TypeScript and PHP. The site is Astro Starlight on GitHub Pages.

Read `docs/resources.md` before you write a lesson. It lists the sources and the license tier of each one.

## Content rules

- Read and learn from every source, whatever its license tier. A link-only or share-alike source still teaches ideas, structure and pitfalls. Absorb them.
- Never copy text or code from any source, also not from MIT or CC0 sources. Write every explanation and every example yourself.
- Avoid the textbook examples: shapes, employees, animals, bank accounts. Prefer examples from real, current work: AI agents and tool calls, LLM message streams, HTTP APIs, CLI tools, rate limiters, feature flags, payments, observability, local-first sync.
- Each lesson shows how one or more well-known Rust projects apply the principle. Name the project and the item, for example `serde_json::Value`, `axum::response::IntoResponse`, `clap::Parser`, `ripgrep`'s crate split, `tokio::sync::mpsc`. Link to the source file or docs.rs page.
- WishCall is AI-written Rust code. It becomes public at github.com/scil/wishcall. Use its real code as smell examples and show the refactored version. Its owner allowed direct use.
- Axum is not in the Rust Playground, and the Playground has no network. Still use Axum code. On the page, rewrite the idea as a runnable snippet with no Axum dependency, for example a small `IntoResponse`-style trait. Keep the real Axum version in the local crate, where `cargo test` runs it.
- Only Rust runs on the site. The Java, JavaScript, TypeScript and PHP code is for reading, so the site has no runner, Run button or local command for it. CI still tests that code, so it stays correct.
- Every code example is a real file under `lessons/<NN-slug>/<language>/` with tests. The site imports these files. Never paste a second copy of the code into a page.
- Each lesson page has seven parts, in this order:
  1. The principle, in one or two sentences.
  2. A bad version.
  3. The Rust version, and the Rust concept that it teaches.
  4. The same idea in the four comparison languages.
  5. "Rust in the wild": real Rust projects that apply it.
  6. "Counterpoint": a box for experts who disagree. If nobody disagrees, leave it out.
  7. An exercise with failing tests.
- Chinese pages are written for Chinese readers, not translated word by word. Use the terms of the Chinese Rust book (kaisery.github.io/trpl-zh-cn) as the glossary.
- Code, code comments, commit messages and files under `docs/` are English only.

## Design and motion rules

The visual design is original: lively, modern, and smooth. Do not copy the look of another documentation site. Design tokens live in `site/src/styles/tokens.css`. Extend them. Do not add a parallel set.

The motion rules follow Emil Kowalski's animation skills (github.com/emilkowalski/skills, MIT):

- Before you write an animation, decide whether it must exist. Actions that happen many times a day, and every keyboard-triggered action, get no animation.
- Name the purpose of each animation: feedback, spatial consistency, state indication, preventing a jarring change, or delight (only for rare moments, such as a passed exercise).
- Animate only `transform`, `opacity` and `clip-path`. Name the exact properties, never `transition: all`.
- Use the curve tokens: `--ease-out` for enter and exit, `--ease-in-out` for movement on screen. Never `ease-in` on UI.
- UI durations stay under 300 ms. Button press feedback is 100 to 160 ms.
- Never start from `scale(0)`. Start from `scale(0.95)` and `opacity: 0`.
- Use CSS transitions, not keyframes, for anything a user can trigger again quickly, because transitions can be interrupted.
- A drag tracks the pointer one to one with no easing. On release, a spring that starts with the release velocity finishes the motion.
- Put hover effects inside `@media (hover: hover) and (pointer: fine)`.
- Every animation has a `prefers-reduced-motion` version with opacity only.
- One entrance per container. A stagger is 30 to 80 ms between items, under 300 ms in total, and only on content that the reader sees once.

## Commands

All commands run from the repository root.

```sh
pnpm -C site install      # install the site
pnpm -C site dev          # local preview
pnpm -C site build        # production build into site/dist
cargo test --workspace    # Rust tests of every lesson
```
