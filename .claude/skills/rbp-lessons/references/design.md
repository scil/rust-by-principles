# Design and motion

The look is our own: lively, modern, with smooth motion. The tokens are in `site/src/styles/tokens.css`: colors (the "ember" accent, "ink" and "paper" neutrals, one color per language), radii, fonts and motion curves. The shared styles are in `site/src/styles/global.css`. Extend these files. A new component uses the existing tokens.

## Motion

The rules follow Emil Kowalski's animation skills (github.com/emilkowalski/skills, MIT). For a hard case, read the original skills `animate`, `choreograph` and `gestures` there.

1. Decide whether it animates. An action that the reader repeats many times, and every keyboard action, changes instantly. Example: switching a language tab with the arrow keys has no slide.
2. Name the purpose: feedback, spatial consistency, state indication, preventing a jarring change, explanation, or delight. Delight is only for rare moments, such as passing an exercise.
3. Use the cheapest tool: a CSS transition first, then a CSS animation for a one-time entrance. This site uses no motion library.
4. Animate `transform`, `opacity` and `clip-path`. An accordion (the output panel, the solution) may grow with `grid-template-rows` or `interpolate-size`. List the exact properties in each `transition`.
5. Curves: `--ease-out` for enter and exit, `--ease-in-out` for movement on screen, `linear` for constant motion such as a spinner, `--ease-spring` for delight only.
6. Durations: press feedback `--dur-press` (120 ms), small changes `--dur-fast`, UI `--dur-ui` (220 ms), reveals `--dur-reveal`. UI motion stays under 300 ms. A once-per-visit entrance, such as the home hero, may take about 600 ms.
7. An element enters from `scale(0.95)` and `opacity: 0`, or from a small `translateY`.
8. Anything the reader can trigger again quickly uses a transition, because a transition can be interrupted. Keyframes are for one-time entrances and the spinner.
9. One entrance per container. A stagger is 30 to 80 ms per item in the UI, and up to about 100 ms on the home page. The lead element moves first and travels farthest.
10. A drag follows the pointer one to one, with no easing. On release, a spring that starts at the release velocity finishes the move.
11. Hover effects sit inside `@media (hover: hover) and (pointer: fine)`.
12. Each animation ships with a `prefers-reduced-motion: reduce` version that keeps only opacity.

## Code display

- Code fonts show every character as typed: ligatures are off, so `=>` stays two characters.
- Comparison panes wrap long lines (`wrap preserveIndent`), because two panes share the width.
- Lesson pages with `<Compare>` get a wider content column (`--sl-content-width: 62rem`) and no table of contents.
