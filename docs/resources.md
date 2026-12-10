# Resource catalog

This catalog lists the open resources that the course can reuse or link to. The course teaches Rust through programming principles, with comparison code in Java, JavaScript, TypeScript and PHP, in English and Chinese.

Research date: 2026-12-09. Stars and dates come from the GitHub API and are approximate. "Last" is the date of the last push. Make sure that a license is still the same before you copy material, because owners can change it.

## Reuse tiers

Every resource has one of three tiers. The tier comes from its license.

| Tier | Licenses | What we can do |
|---|---|---|
| Adapt | MIT, Apache-2.0, BSD, CC0, CC-BY, MPL-2.0 | Copy, change and translate. Keep the copyright notice and name the source. Files that we change from an MPL-2.0 source stay MPL-2.0. |
| Share-alike | CC BY-SA, GPL, AGPL | If the copied part keeps the same license, you can copy it. Avoid this in the course, and link instead. |
| Link only | No license, "All rights reserved", NC (noncommercial), ND (no derivatives), book text | Link and write our own summary. Quote at most one short sentence. |

Some repositories translate a copyrighted book and say MIT. Their tier is still link only, because the repository owner cannot give rights to text that they do not own.

## 1. Clean Code

### 1.1 Language adaptations

These repositories follow the same section list. The JS repository is the original, and the others port it.

| Resource | Language | License | Stars / last | Tier | Use |
|---|---|---|---|---|---|
| [ryanmcdermott/clean-code-javascript](https://github.com/ryanmcdermott/clean-code-javascript) | JS | MIT | 94.7k / 2024-07 | Adapt | Lesson spine. Bad/Good pairs for the JS column. |
| [labs42io/clean-code-typescript](https://github.com/labs42io/clean-code-typescript) | TS | MIT | 9.9k / 2025-07 | Adapt | TS column. Same sections as JS. |
| [piotrplenik/clean-code-php](https://github.com/piotrplenik/clean-code-php) | PHP | MIT | 12.5k / 2024-05 | Adapt | PHP column. Has no Testing, Concurrency, Error Handling, Formatting or Comments sections. |
| [leonardolemie/clean-code-java](https://github.com/leonardolemie/clean-code-java) | Java | MIT | 0.5k / 2024-06 | Adapt | Java column. A port of the JS repository, so sections map one to one. |
| [thangchung/clean-code-dotnet](https://github.com/thangchung/clean-code-dotnet) | C# | MIT | 7.8k / 2026-02 | Adapt | Optional extra column. |
| [zedr/clean-code-python](https://github.com/zedr/clean-code-python) | Python | MIT | 4.9k / 2023-06 | Adapt | Optional extra column. |
| [Pungyeon/clean-go-article](https://github.com/Pungyeon/clean-go-article) | Go | none found | 3.1k / 2023-01 | Link only | Good Go error and interface sections. |
| [fonluc/clean-code-rust](https://github.com/fonluc/clean-code-rust) | Rust | none found | 5 / 2024-08 | Link only | Low quality. No good licensed Rust adaptation exists, so the Rust column is original work. |

Section lists for lesson mapping:

- JS and TS: Introduction, Variables, Functions, Objects and Data Structures, Classes, SOLID, Testing, Concurrency, Error Handling, Formatting, Comments.
- PHP: Introduction, Variables, Comparison, Functions, Objects and Data Structures, Classes, SOLID, DRY.

### 1.2 Chinese translations of the adaptations

| Resource | Of | License | Stars / last | Tier |
|---|---|---|---|---|
| [beginor/clean-code-javascript](https://github.com/beginor/clean-code-javascript) | JS, Simplified Chinese | MIT | 0.9k / 2022-01 | Adapt |
| [alivebao/clean-code-js](https://github.com/alivebao/clean-code-js) | JS, Simplified Chinese | MIT | 2.1k / 2019-01 | Adapt |
| [AllJointTW/clean-code-javascript](https://github.com/AllJointTW/clean-code-javascript) | JS, Traditional Chinese | MIT | 1.0k / 2023-04 | Adapt |
| [beginor/clean-code-typescript](https://github.com/beginor/clean-code-typescript) | TS, Simplified Chinese | MIT | 0.2k / 2020-12 | Adapt |
| [php-cpm/clean-code-php](https://github.com/php-cpm/clean-code-php) | PHP, Simplified Chinese | MIT | 0.8k / 2021-11 | Adapt |
| [pipiliang/clean-code-typescript](https://github.com/pipiliang/clean-code-typescript) | TS, Simplified Chinese | none found | 0.2k / 2024-11 | Link only |
| [glen9527/Clean-Code-zh](https://github.com/glen9527/Clean-Code-zh) | The book itself | Book copyright | 0.3k / 2023-01 | Do not use |

No Chinese Clean Code material for Rust exists. The course fills this gap.

### 1.3 Book code and chapter 14 (Args)

| Resource | Language | License | Tier | Use |
|---|---|---|---|---|
| [unclebob/fitnesse](https://github.com/unclebob/fitnesse) | Java | CPL-1.0 | Link, small quotes | Real code behind chapters 3 and 15. |
| [unclebob/javaargs](https://github.com/unclebob/javaargs) | Java | none found | Link only | Reference for our own Rust Args capstone. |
| [nealhu/args-kata](https://github.com/nealhu/args-kata) | Java, JS | MIT | Adapt | Kata format for the Args capstone. |

### 1.4 Chapter 17 smells and heuristics

| Resource | License | Tier | Use |
|---|---|---|---|
| [janaipakos/Clean-Code-Smells-and-Heuristics](https://github.com/janaipakos/Clean-Code-Smells-and-Heuristics) | CC0-1.0 | Adapt | Smell codes (C1, G5 and so on) as lesson tags. |
| [homostellaris/clean-code-smells-and-heuristics](https://github.com/homostellaris/clean-code-smells-and-heuristics) | none found | Link only | One page per smell. |
| [wojteklu clean_code.md gist](https://gist.github.com/wojteklu/73c6914cc446146b8b533c0988cf8d29) | none found | Link only | The most shared one-page summary. |

### 1.5 Critiques

Each lesson can have a "Counterpoint" box. We summarize and link these. We do not copy them.

| Resource | Use |
|---|---|
| [qntm: critique of Clean Code (2020)](https://qntm.org/clean) | Critique of the book's own examples. |
| [Casey Muratori: Clean Code, Horrible Performance](https://www.computerenhance.com/p/clean-code-horrible-performance) | Base for our own Rust benchmark: `dyn Trait` against `enum`. |
| [johnousterhout/aposd-vs-clean-code](https://github.com/johnousterhout/aposd-vs-clean-code) | Ousterhout and Martin debate function length, comments and TDD. |
| [bugzmanov/cleancode-critique](https://bugzmanov.github.io/cleancode-critique) | Chapter-by-chapter critique. |

## 2. Other practice books

| Book | Free companion | License | Tier | Use |
|---|---|---|---|---|
| Fowler, Refactoring (2nd ed.) | [refactoring.com/catalog](https://refactoring.com/catalog/) | All rights reserved | Link only | Refactoring names. |
| Fowler, Refactoring, chapter 1 | [emilybache/Theatrical-Players-Refactoring-Kata](https://github.com/emilybache/Theatrical-Players-Refactoring-Kata) | MIT | Adapt | The book's invoice example in all five languages. |
| Ousterhout, A Philosophy of Software Design | [book page](https://web.stanford.edu/~ouster/cgi-bin/aposd.php) | Book copyright | Link only | Deep modules, information hiding, "define errors out of existence". |
| Ousterhout, Chinese | [Cactus-proj/A-Philosophy-of-Software-Design-zh](https://github.com/Cactus-proj/A-Philosophy-of-Software-Design-zh) | Book translation | Link only | Check Chinese terms against it. |
| Beck, Test-Driven Development by Example | none | Book copyright | Link only | Write our own Money example in five languages. |
| Beck, Tidy First? | [tidyfirst.substack.com](https://tidyfirst.substack.com) | Copyright | Link only | Tidying names as micro-lessons. |
| Feathers, Working Effectively with Legacy Code | [sample chapter on seams](https://www.informit.com/articles/article.aspx?p=359417), [Fowler: LegacySeam](https://martinfowler.com/bliki/LegacySeam.html) | Copyright | Link only | Our own Rust seam table: traits, generics, `cfg(test)`, features. |
| Wlaschin, Domain Modeling Made Functional | [swlaschin/DomainModelingMadeFunctional](https://github.com/swlaschin/DomainModelingMadeFunctional) | Apache-2.0 | Adapt | Port the order-taking domain to Rust. |
| Wlaschin, articles | [fsharpforfunandprofit.com](https://fsharpforfunandprofit.com) | none found | Link only | "Make illegal states unrepresentable", railway oriented programming. |
| Hunt and Thomas, The Pragmatic Programmer | [pragprog.com/tips](https://pragprog.com/tips/) | All rights reserved | Link only | Tip numbers as principle anchors. |
| refactoring.guru | [refactoring.guru](https://refactoring.guru), Chinese at [refactoringguru.cn](https://refactoringguru.cn) | Site: all rights reserved. Code repos: CC BY-NC-ND 4.0 | Link only | Bilingual further reading. Has Rust patterns. |

## 3. Katas

All of Emily Bache's katas below have MIT licenses and ship Java, JS, TS, PHP and Rust code. They are the hands-on track.

| Kata | License | Stars / last | Chinese | Topic |
|---|---|---|---|---|
| [Theatrical Players](https://github.com/emilybache/Theatrical-Players-Refactoring-Kata) | MIT | 254 / 2026-08 | no | Refactoring chapter 1 |
| [Gilded Rose](https://github.com/emilybache/GildedRose-Refactoring-Kata) | MIT | 4.3k / 2026-08 | yes, `GildedRoseRequirements_zh.txt` | Legacy code, conditionals |
| [Tennis](https://github.com/emilybache/Tennis-Refactoring-Kata) | MIT | 0.8k / 2026 | no | Naming, conditionals |
| [Parrot](https://github.com/emilybache/Parrot-Refactoring-Kata) | MIT | 136 / 2026-11 | no | Replace conditional with polymorphism, `enum` against `trait` |
| [Yatzy](https://github.com/emilybache/Yatzy-Refactoring-Kata) | MIT | 119 / 2026 | no | Duplication |
| [Racing Car](https://github.com/emilybache/Racing-Car-Katas) | MIT | 322 / 2025 | no | SOLID, testability, seams |
| [sandromancuso/trip-service-kata](https://github.com/sandromancuso/trip-service-kata) | none found | 457 / 2024 | no | Link only |
| [Exercism](https://exercism.org) (java, javascript, typescript, php, rust tracks) | MIT | active 2026-12 | unverified | Test-first exercises |

## 4. Design patterns

| Resource | Language | License | Tier | Use |
|---|---|---|---|---|
| [rust-unofficial/patterns](https://github.com/rust-unofficial/patterns) | Rust | MPL-2.0 | Adapt | Idioms, patterns, anti-patterns. |
| [iluwatar/java-design-patterns](https://github.com/iluwatar/java-design-patterns) | Java, has Chinese | MIT | Adapt | Java column and Chinese pattern texts. |
| [nilbuild/design-patterns-for-humans](https://github.com/nilbuild/design-patterns-for-humans) | PHP | CC BY 4.0 | Adapt | PHP column, plain explanations. |
| [sohamkamani/javascript-design-patterns-for-humans](https://github.com/sohamkamani/javascript-design-patterns-for-humans) | JS | MIT-style | Adapt | JS column. |
| [torokmark/design_patterns_in_typescript](https://github.com/torokmark/design_patterns_in_typescript) | TS | MIT | Adapt | TS column. Last update 2023. |

## 5. Rust learning resources

### 5.1 Official

| Resource | License | Chinese | Use |
|---|---|---|---|
| [The Rust Programming Language](https://doc.rust-lang.org/book) | MIT OR Apache-2.0 | [trpl-zh-cn](https://kaisery.github.io/trpl-zh-cn) (MIT, current) | Link. The Chinese edition is our glossary source. |
| [Rust by Example](https://doc.rust-lang.org/rust-by-example) | Apache-2.0 | [rustwiki.org](https://rustwiki.org/zh-CN/rust-by-example) | Link for syntax details. |
| [Rustlings](https://github.com/rust-lang/rustlings) | MIT | rustlings-cn, stale | Exercise format: fix code until it compiles. |
| [Rust API Guidelines](https://rust-lang.github.io/api-guidelines) | Apache-2.0 | none | Rust's own naming and interface rules. |
| [Clippy lints](https://rust-lang.github.io/rust-clippy) | MIT OR Apache-2.0 | none | Map each code smell to a lint name. |
| [Rust Style Guide](https://doc.rust-lang.org/style-guide/) | MIT OR Apache-2.0 | none | Formatting lesson. |

### 5.2 Books and courses

| Resource | License | Tier | Use |
|---|---|---|---|
| [Comprehensive Rust](https://google.github.io/comprehensive-rust) | Code Apache-2.0, text CC-BY-4.0 | Adapt | Exercises and the i18n model. Chinese edition from 2024. |
| [Microsoft RustTraining](https://github.com/microsoft/RustTraining) | Code MIT, docs CC-BY-4.0 | Adapt | rust-patterns and type-driven-correctness books. |
| [Rust for C#/.NET Developers](https://microsoft.github.io/rust-for-dotnet-devs) | MIT (GitHub shows NOASSERTION, read LICENSE) | Adapt | Best model for our page format: one concept, two languages side by side. |
| [Rust Cookbook](https://rust-lang-nursery.github.io/rust-cookbook) | CC0-1.0 | Adapt | Recipes. All its crates are in the Playground. |
| [Too Many Linked Lists](https://rust-unofficial.github.io/too-many-lists) | MIT | Adapt | Ownership sidebar. |
| [Rust Atomics and Locks](https://mara.nl/atomics) | Code free to use, text copyright | Link text, adapt code | Concurrency lesson. |
| [Effective Rust](https://www.lurklurk.org/effective-rust) | CC BY-NC-ND 4.0 | Link only | 35 items that match Clean Code themes. |
| [100 Exercises To Learn Rust](https://rust-exercises.com) | PolyForm Noncommercial | Link only | Structure idea. |
| [yoshuawuyts/rust-for-js-people](https://github.com/yoshuawuyts/rust-for-js-people) | Apache-2.0 | Adapt | JS to Rust notes. |
| [programming-idioms.org](https://programming-idioms.org) | CC BY-SA 3.0 | Share-alike | Link for one idiom in many languages. |

No maintained open guide "Rust for PHP developers" exists. The PHP column is original work.

### 5.3 Chinese

| Resource | License | Tier | Use |
|---|---|---|---|
| [Rust-Coding-Guidelines/rust-coding-guidelines-zh](https://github.com/Rust-Coding-Guidelines/rust-coding-guidelines-zh) | MIT | Adapt | Closest Chinese "clean code for Rust". |
| [Rust By Practice](https://practice.course.rs) | CC-BY-4.0 | Adapt | Bilingual exercises. |
| [Rust 语言圣经 (course.rs)](https://course.rs) | No license | Link only | Popular Chinese Rust book. |

## 6. Case-study libraries

| Library | License | Since / version | Stars | Lesson |
|---|---|---|---|---|
| [Axum](https://github.com/tokio-rs/axum) | MIT | 2021 / 0.8 | 28k | Extractors, `State`, tower layers: construction against use. Not in the Playground. |
| [Actix Web](https://github.com/actix/actix-web) | MIT OR Apache-2.0 | 2017 / 4.22 | 25k | Compare its app factory with Axum. |
| [tower](https://github.com/tower-rs/tower) | MIT | 2016 / 0.5 | 4.5k | `Service` as a deep module. |
| [tokio](https://github.com/tokio-rs/tokio) | MIT | 2016 / 1.54 | 34k | Channels against shared state. Mini-redis tutorial. |
| [Tauri v2](https://github.com/tauri-apps/tauri) | Apache-2.0 OR MIT | 2019 / 2.13 | 114k | Rust core and web front end: boundaries. Chinese docs. |
| [egui](https://github.com/emilk/egui) | MIT OR Apache-2.0 | 2019 / 0.38 | 33k | Immediate mode GUI. Runs on the web page as WebAssembly. |
| [iced](https://github.com/iced-rs/iced) | MIT | 2019 / 0.14 | 32k | Elm architecture: state, message, update, view. |
| [serde](https://github.com/serde-rs/serde) | MIT OR Apache-2.0 | 2013 / 1.0 | 11k | Data model apart from formats. |
| [clap](https://github.com/clap-rs/clap) | MIT OR Apache-2.0 | 2015 / 4.6 | 17k | Builder API against derive API. Successive refinement. |
| [ripgrep](https://github.com/BurntSushi/ripgrep) | Unlicense OR MIT | 2016 / 16.0 | 71k | Clean code to read: workspace split into crates. |
| [anyhow](https://github.com/dtolnay/anyhow), [thiserror](https://github.com/dtolnay/thiserror) | MIT OR Apache-2.0 | 2019 | 7k, 6k | Error handling in applications and libraries. |
| [Slint](https://github.com/slint-ui/slint) | GPL-3.0 or commercial | 2020 / 1.19 | 25k | Design contrast only, because of its license. |

Real-world projects:

| Project | License | Note |
|---|---|---|
| [gothinkster/realworld](https://github.com/gothinkster/realworld) | MIT | One spec (a blog app called Conduit) built in many languages. Base for a cross-language capstone. |
| [raeperd/realworld-springboot-java](https://github.com/raeperd/realworld-springboot-java) | MIT | Java, active. |
| [gothinkster/node-express-realworld-example-app](https://github.com/gothinkster/node-express-realworld-example-app) | MIT (package.json only) | TS. |
| [alexeymezenin/laravel-realworld-example-app](https://github.com/alexeymezenin/laravel-realworld-example-app) | MIT | PHP. |
| [launchbadge/realworld-axum-sqlx](https://github.com/launchbadge/realworld-axum-sqlx) | AGPL-3.0 | Share-alike. We write our own MIT Axum version. |
| [LukeMathWalker/zero-to-production](https://github.com/LukeMathWalker/zero-to-production) | Apache-2.0 | Book code, actix-web. Further reading. |
| WishCall | Owner's own project | Real AI-written Rust code as smell examples. |

## 7. Style guides and linters

| Language | Guide | License | Tier | Linter |
|---|---|---|---|---|
| Java | [Google Java Style](https://google.github.io/styleguide/javaguide.html) | CC-BY 3.0 | Adapt | Checkstyle |
| JS | [Airbnb JavaScript](https://github.com/airbnb/javascript), Chinese [lin-123/javascript](https://github.com/lin-123/javascript) | MIT | Adapt | [ESLint](https://eslint.org) |
| TS | [Google TypeScript Style](https://google.github.io/styleguide/tsguide.html) | CC-BY 3.0 | Adapt | [typescript-eslint](https://typescript-eslint.io) |
| PHP | [PSR-12](https://www.php-fig.org/psr/psr-12/), [PER Coding Style](https://www.php-fig.org/per/coding-style/) | CC-BY (text) | Adapt | [PHPStan](https://phpstan.org) |
| PHP | [PHP The Right Way](https://phptherightway.com) | CC BY-NC-SA 3.0 | Link only | |
| Rust | [Rust Style Guide](https://doc.rust-lang.org/style-guide/), [Clippy](https://github.com/rust-lang/rust-clippy) | MIT OR Apache-2.0 | Adapt | rustfmt, Clippy |
| Java | [Effective Java 3e code](https://github.com/jbloch/effective-java-3e-source-code) | none found | Link only | |

## 8. Running code in the browser

| Tool | Status | Use |
|---|---|---|
| [Rust Playground](https://play.rust-lang.org) `POST /execute` | Official since 2016. CORS allows any site. No network, 512 MB memory. 537 crates, including tokio, serde, thiserror, anyhow. Axum is not included. | Main runner for Rust. Check each snippet's crates against `GET /meta/crates` at build time. |
| [wasm-rustc](https://github.com/Mearman/wasm-rustc), [rubrc](https://github.com/oligamiq/rubrc) | Young, no license. Need COOP/COEP headers, which GitHub Pages cannot send. | Later experiment only. |
| [BrowserPod](https://labs.leaningtech.com/blog/browserpod-rust) | Commercial. Runs precompiled binaries. | Not used. |
| Runtimes for Java, JS, TS, PHP | Not needed | The comparison code is for reading only. CI tests it. |

## 9. Gaps the course fills

- A good, licensed Rust adaptation of Clean Code.
- Clean Code and Refactoring material for Rust in Chinese.
- A "Rust for PHP developers" guide.
- An MIT Axum implementation of the RealWorld spec.
