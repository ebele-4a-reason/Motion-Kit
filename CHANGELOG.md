# Changelog

All notable changes to Motion Kit are documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/).

## [0.1.0] - 2026-12-16

Initial release.

### Added

- `xy-motion-root()` for shared motion settings.
- `xy-fade-in(selector)` for fade-in animations.
- `xy-slide-up(selector)` for slide-up animations.
- `xy-hover-lift(selector)` for hover lift effects.
- `xy-stagger(selector, n:8)` for sequential animation delays.
- Customizable animation settings using CSS custom properties.
- Dynamic stagger generation using the `n` parameter.

### Changes in v0.1.1

- Cleaned up and reformatted the entire `motion-kit.fscss` file
- Improved section headers and visual structure
- Made comments clearer and more consistent
- Standardized indentation and spacing
- No changes to functionality or public API


## [0.2.0] - 2026-12-19

### Added

- `xy-fade-out(selector)`, which fades elements out and keeps them hidden.
- `xy-slide-down(selector)`, which fades elements in while sliding down from above.
- `xy-slide-left(selector)`, which fades elements in while sliding left from the right.
- `xy-slide-right(selector)`, which fades elements in while sliding right from the left.
- `xy-scale-in(selector)`, which fades elements in while growing from a smaller size.
- Matching keyframes helpers for each new animation.
- Per-element customization with `--mk-duration`, `--mk-easing`, `--mk-delay`, `--mk-lift` and `--mk-stagger-delay`.
- A new shared variable, `--motion-scale`, for the starting size of `xy-scale-in`.
- A reduced motion rule that makes animations and transitions near-instant for visitors who ask their device to reduce motion. It is included when everything is imported with `(*)`.
- Usage examples for every helper in the README.

### Changed

- Default timing is now `400ms` (was `300ms`), with the easing `cubic-bezier(0.22, 1, 0.36, 1)` (was `cubic-bezier(0.2, 0.8, 0.2, 1)`) and a slide distance of `1.25rem` (was `1rem`).
- Helpers take only a selector. Timing is changed with the CSS variables above. `xy-stagger` also still takes a count, as in `xy-stagger(selector, n:8)`.
- `xy-hover-lift` now uses `--mk-easing` and can be adjusted with `--mk-lift`.
- Entrance animations now use the `backwards` fill mode instead of `both`.

### Fixed

- `xy-hover-lift` had no effect on an element that also had `xy-slide-up`, because the finished animation held its last frame and overrode the hover. Entrance animations now release the element when they end.

## [0.5.0] - 2026-12-23

### Added
- **`xy-view-reveal`** helper using native CSS `animation-timeline: view()` to scrub `motion-kit-*` keyframe animations as elements scroll into view.
- **`xy-scroll-progress`** helper and `motion-kit-progress-x` keyframes using native CSS `animation-timeline: scroll()` for scroll progress indicators (supporting `block` and `inline` axes).
- Shared `--motion-view-range` custom property (defaulting to `entry 0% cover 30%`) on `:root`.
- Per-element `--mk-view-range` and `--mk-view-fill` overrides (`backwards` by default for entrance animations; `both` for exit animations such as `motion-kit-fade-out`).
- Scoped `prefers-reduced-motion: reduce` guards for scroll-driven helpers, including disabling reveals and collapsing `xy-scroll-progress` to `scaleX(0)`.

### Changed
- Updated `package.json` version to `0.5.0`, description, keywords, and helper/keyframe lists.
- Updated XFCMD snippets (`./xfcmds/enable.xfcmd`) for `0.5.0`, including `xy-view-reveal` and `xy-scroll-progress`.
- Expanded `README.md` with scroll-driven helper documentation, customization tokens, accessibility notes, troubleshooting, and version history.

