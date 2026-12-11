# Agent notes for Rust by Principles

A public course that teaches Rust principle-first: each lesson takes a programming principle and shows the Rust feature behind it. Java, JavaScript, TypeScript and PHP stand next to Rust for comparison. The site is in English and Chinese, built with Astro Starlight, on GitHub Pages.

- Before you add or change a lesson, an exercise, or a site component, style or animation, read `.claude/skills/rbp-lessons/SKILL.md`.
- `docs/course-design.md` holds the owner's decisions and their reasons. When a request changes a decision, update that file in the same commit.

## Rules for every task

- Write every sentence and every code example yourself. Read every source in `docs/resources.md` for ideas, whatever its license.
- Only Rust runs on the site. The comparison languages are read-only: show their code, with no runner and no Run button.
- Store each code example in one place only: a tested file in `lessons/`. Pages import that file and hold no copy of the code.
- Code, code comments, commit messages and files under `docs/` are English. The Chinese pages are under `site/src/content/docs/zh-cn/`.
- Code is MIT, text is CC BY 4.0. The README's "License" section says which files are which.
- CI tests each lesson's code in each language once, and again only after that code changes (`scripts/ci-pass.sh`). Then it deploys. After your change, commit and push, and read the CI result. Skip a local run of the full test suite before the push.
