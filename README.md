<p align="center">
  <img src="assets/file_00000000f2208210873a978f0c522064.png" alt="Motion Kit logo" width="160">
</p>

# Motion Kit

Motion Kit is a reusable animation library for [FSCSS](https://fscss.onrender.com). It gives you ready-made helpers for entrance animations, exit animations and hover effects, all customizable through CSS variables, so you never have to rewrite the same keyframes in a new project.

Version 0.2.0 · [Documentation](https://motion-kit-17.vercel.app)

## Contents

- [Features](#features)
- [Requirements](#requirements)
- [Getting Started](#getting-started)
- [Example](#example)
- [Helper Reference](#helper-reference)
  - [xy-motion-root](#xy-motion-root)
  - [xy-fade-in](#xy-fade-in)
  - [xy-fade-out](#xy-fade-out)
  - [xy-slide-up](#xy-slide-up)
  - [xy-slide-down](#xy-slide-down)
  - [xy-slide-left](#xy-slide-left)
  - [xy-slide-right](#xy-slide-right)
  - [xy-scale-in](#xy-scale-in)
  - [xy-hover-lift](#xy-hover-lift)
  - [xy-stagger](#xy-stagger)
  - [Combining helpers](#combining-helpers)
- [Customization](#customization)
- [Accessibility](#accessibility)
- [What's New in 0.2.0](#whats-new-in-020)
- [Troubleshooting](#troubleshooting)
- [Contributing](#contributing)
- [Author](#author)
- [License](#license)

## Features

- Ten reusable helpers for fades, slides, scaling, hover effects and staggered delays.
- Duration, easing, delay, distance and stagger delay are controlled with CSS custom properties, for the whole site or for a single element.
- Respects the visitor's reduced motion setting.
- Import everything at once, or only the helpers you need.
- Compiles to plain CSS, with no JavaScript at runtime.
- Every helper name starts with `xy-`, so it won't clash with helpers from other FSCSS libraries.

| Helper | What it does |
| --- | --- |
| `xy-motion-root` | Defines the shared motion settings. |
| `xy-fade-in(selector)` | Fades the selected elements in. |
| `xy-fade-out(selector)` | Fades the selected elements out and keeps them hidden. |
| `xy-slide-up(selector)` | Fades in while sliding up from below. |
| `xy-slide-down(selector)` | Fades in while sliding down from above. |
| `xy-slide-left(selector)` | Fades in while sliding left, from the right. |
| `xy-slide-right(selector)` | Fades in while sliding right, from the left. |
| `xy-scale-in(selector)` | Fades in while growing from a smaller size. |
| `xy-hover-lift(selector)` | Lifts the selected elements slightly on hover. |
| `xy-stagger(selector, n:8)` | Delays each child's animation a little more than the one before it. |

## Requirements

- FSCSS 1.2.6 or later. Motion Kit has been tested with version 1.2.6.
- The `fscss` command-line tool to compile your files. You can install it with `npm install -g fscss`.

## Getting Started

### 1. Import it

Add this line at the top of your FSCSS file:

```fscss
@import((*) from motion-kit)
```

Importing everything also registers the shared variables, all the keyframes and the reduced motion rule, so you don't need to set anything up yourself.

If you would rather keep the library in your project, download `motion-kit.fscss` from this repository, put it in the same folder as your own FSCSS file, and import it with a quoted path:

```fscss
@import((*) from "./motion-kit.fscss")
```

Keep the quotes and the `./`. Without quotes, FSCSS looks for a library by name instead of reading your file.

### 2. Apply the helpers

```fscss
@xy-fade-in(.box)
@xy-slide-up(.card)
@xy-hover-lift(.card)
@xy-stagger(.items > .card, 4)
```

Each helper takes a CSS selector. Don't put a semicolon after a helper call. See [Troubleshooting](#troubleshooting) for why.

### 3. Write your HTML

Use the same class names you passed to the helpers:

```html
<div class="box">Fade In Box</div>

<div class="items">
    <div class="card">Card 1</div>
    <div class="card">Card 2</div>
    <div class="card">Card 3</div>
    <div class="card">Card 4</div>
</div>
```

### 4. Compile and link

```
fscss demo.fscss demo.css
```

```html
<link rel="stylesheet" href="demo.css">
```

### Importing only what you need

To bring in only some helpers, import them by name. You then have to register the shared variables and the keyframes yourself:

```fscss
@import((
    xy-motion-root,
    xy-fade-in-keyframes,
    xy-fade-in,
    xy-slide-up-keyframes,
    xy-slide-up
) from motion-kit)

:root {
    @xy-motion-root()
}

@xy-fade-in-keyframes()
@xy-slide-up-keyframes()

@xy-fade-in(.box)
@xy-slide-up(.card)
```

Every animation helper has a matching `-keyframes` helper, for example `xy-fade-in` and `xy-fade-in-keyframes`. Import and call both. `xy-hover-lift` and `xy-stagger` don't need keyframes.

The reduced motion rule is not a helper, so it is only included when you import everything with `(*)`. See [Accessibility](#accessibility).

## Example

The screenshot below shows Motion Kit running in a browser.

![Motion Kit demo](assets/Screenshot_20261215-233620.jpg)

The FSCSS behind it:

```fscss
@import((*) from motion-kit)

@xy-fade-in(.box)
@xy-slide-up(.items > .card)
@xy-hover-lift(.items > .card)
@xy-stagger(.items > .card, 4)
```

The cards slide up one after another, and each one lifts when you hover over it.

## Helper Reference

Every helper takes a CSS selector and is called on its own line, with no semicolon. The examples below show the FSCSS, the HTML it works on, and what you will see.

### xy-motion-root

Sets up the shared variables that every other helper reads. A wildcard import already does this, so you only call it yourself when you import helpers by name.

**FSCSS**

```fscss
:root {
    @xy-motion-root()
}
```

**What it defines**

```css
:root {
    --motion-duration: 400ms;
    --motion-ease: cubic-bezier(0.22, 1, 0.36, 1);
    --motion-distance: 1.25rem;
    --motion-stagger-delay: 80ms;
    --motion-scale: 0.92;
}
```

It has to go inside `:root`. See [Customization](#customization) for how to change the values.

### xy-fade-in

Makes elements appear gradually when the page loads.

**FSCSS**

```fscss
@xy-fade-in(.title)
```

**HTML**

```html
<h1 class="title">Welcome</h1>
```

**What you will see:** the heading starts invisible and fades to fully visible. If you give it a delay, it stays hidden until its turn instead of flashing into view first.

**Adjust it**

```css
.title {
    --mk-duration: 1s;
    --mk-delay: 300ms;
}
```

### xy-fade-out

Makes elements disappear gradually and stay hidden.

**FSCSS**

```fscss
@xy-fade-out(.notice)
```

**HTML**

```html
<div class="notice">Saved successfully</div>
```

**What you will see:** the element fades from visible to invisible and stays invisible. The animation starts as soon as the page loads, so there are two common ways to use it.

*Hide an element after a few seconds.* Add a delay. The element stays visible during the delay, then fades out:

```css
.notice {
    --mk-delay: 3s;
}
```

*Hide an element when something happens.* Apply the helper to a class, then add that class with JavaScript when you want it to fade:

```fscss
@xy-fade-out(.box.hide)
```

```js
document.querySelector(".box").classList.add("hide");
```

### xy-slide-up

Fades elements in while they move up from below.

**FSCSS**

```fscss
@xy-slide-up(.card)
```

**HTML**

```html
<div class="card">Hello</div>
```

**What you will see:** the card starts a little lower than its final position, invisible, and rises into place while fading in. The distance is `--motion-distance`.

**Adjust it**

```css
.card {
    --mk-duration: 800ms;
    --motion-distance: 3rem;
}
```

### xy-slide-down

Fades elements in while they move down from above. It suits dropdowns, banners and notices that appear at the top.

**FSCSS**

```fscss
@xy-slide-down(.banner)
```

**HTML**

```html
<div class="banner">New version available</div>
```

**What you will see:** the banner starts above its final position, invisible, and drops into place while fading in.

### xy-slide-left

Fades elements in while they move left. They start on the right and travel `--motion-distance` to their final position.

**FSCSS**

```fscss
@xy-slide-left(.panel)
```

**HTML**

```html
<aside class="panel">Details</aside>
```

**What you will see:** the panel appears from the right and slides leftward into place. It suits side panels and content that enters from the right edge.

### xy-slide-right

Fades elements in while they move right. They start on the left and travel `--motion-distance` to their final position.

**FSCSS**

```fscss
@xy-slide-right(.menu)
```

**HTML**

```html
<nav class="menu">Menu</nav>
```

**What you will see:** the menu appears from the left and slides rightward into place. Use it for navigation and anything that enters from the left edge.

### xy-scale-in

Fades elements in while they grow from a smaller size to full size.

**FSCSS**

```fscss
@xy-scale-in(.badge)
```

**HTML**

```html
<span class="badge">New</span>
```

**What you will see:** the badge starts slightly smaller and invisible, then grows to full size while fading in. It suits badges, buttons, modals and images.

**Adjust it**

```css
.badge {
    --motion-scale: 0.5;
}
```

A smaller number means the element starts smaller, so the effect is stronger. The default is `0.92`.

### xy-hover-lift

Raises an element slightly when the pointer is over it.

**FSCSS**

```fscss
@xy-hover-lift(.card)
```

**HTML**

```html
<div class="card">Hover over me</div>
```

**What you will see:** the card rises by half of `--motion-distance` while the pointer is over it, and settles back smoothly when the pointer leaves. On a touch screen it lifts while you press it.

**Adjust it**

```css
.card {
    --mk-lift: -1rem;
}
```

A negative number moves the element up. A larger number lifts it higher. It works on the same element as an entrance animation, so you can give a card both `xy-slide-up` and `xy-hover-lift`.

### xy-stagger

Makes a group of elements start one after another instead of all at once.

**FSCSS**

```fscss
@xy-slide-up(.items > .card)
@xy-stagger(.items > .card, 4)
```

**HTML**

```html
<div class="items">
    <div class="card">Card 1</div>
    <div class="card">Card 2</div>
    <div class="card">Card 3</div>
    <div class="card">Card 4</div>
</div>
```

**What you will see:** the first card slides up after one stagger step, the second after two, and so on.

- The `4` is how many child positions to generate. It defaults to `8` if you leave it out.
- Stagger only sets delays. Always pair it with an animation helper on the same selector, such as `xy-slide-up` or `xy-fade-in`. Without one, nothing visible happens.
- Delays follow each element's position among its siblings, so keep the staggered elements together in their own container.

**Adjust it**

```css
.items {
    --mk-stagger-delay: 200ms;
}
```

### Combining helpers

Helpers work together when you apply them to the same selector. This gives cards that slide in one by one and lift on hover:

```fscss
@xy-slide-up(.items > .card)
@xy-stagger(.items > .card, 4)
@xy-hover-lift(.items > .card)
```

And this fades a title in after a short pause:

```fscss
@xy-fade-in(.title)
```

```css
.title {
    --mk-delay: 500ms;
}
```
## Customization

You never need to edit `motion-kit.fscss`. Change the variables in your own file, after the import, and your values take priority.

### Settings for the whole site

```fscss
@import((*) from motion-kit)

:root {
    --motion-duration: 600ms;
    --motion-ease: ease-in-out;
    --motion-distance: 2rem;
    --motion-stagger-delay: 120ms;
    --motion-scale: 0.8;
}
```

| Variable | Default | What it controls |
| --- | --- | --- |
| `--motion-duration` | `400ms` | How long animations and hover transitions take. |
| `--motion-ease` | `cubic-bezier(0.22, 1, 0.36, 1)` | The easing curve. |
| `--motion-distance` | `1.25rem` | How far the slide helpers move, and the base for hover lift. |
| `--motion-stagger-delay` | `80ms` | The gap between stagger steps. |
| `--motion-scale` | `0.92` | The starting size for `xy-scale-in`. |

If you write plain CSS instead, put the same `:root` block in a stylesheet that loads after the compiled Motion Kit CSS.

### Settings for one element

Set these on an element, or on its container, to change only that element:

```css
.hero {
    --mk-duration: 1s;
    --mk-easing: ease-out;
    --mk-delay: 300ms;
}

.card {
    --mk-lift: -1rem;
}

.items {
    --mk-stagger-delay: 200ms;
}
```

| Variable | Used by | What it controls |
| --- | --- | --- |
| `--mk-duration` | All animation helpers and `xy-hover-lift` | Overrides the duration for this element. |
| `--mk-easing` | The same helpers | Overrides the easing curve. |
| `--mk-delay` | All animation helpers | Makes the animation wait before it starts. |
| `--mk-lift` | `xy-hover-lift` | How far the element lifts on hover. |
| `--mk-stagger-delay` | `xy-stagger` | The gap between stagger steps. |

Custom properties are inherited by children, so setting `--mk-stagger-delay` on `.items` applies to every card inside it.

## Accessibility

Motion Kit includes a rule for visitors who ask their device to reduce motion. When the setting is on, animations and transitions finish almost instantly, and elements simply appear in their final state.

This rule is included when you import everything with `@import((*) from motion-kit)`. If you import helpers by name, it is not included, so add your own reduced motion rule.

## What's New in 0.2.0

- Five new helpers: `xy-fade-out`, `xy-slide-down`, `xy-slide-left`, `xy-slide-right` and `xy-scale-in`.
- Per-element customization with `--mk-duration`, `--mk-easing`, `--mk-delay`, `--mk-lift` and `--mk-stagger-delay`.
- A reduced motion rule.
- A new shared variable, `--motion-scale`.
- New default timing: 400ms, with a softer easing curve and a slightly longer slide distance.
- Entrance animations no longer override hover effects, so `xy-hover-lift` works on the same element as `xy-slide-up`.
- Helpers now take only a selector. `xy-stagger` also takes a count. To change timing, use the variables above.

See the [changelog](CHANGELOG.md) for the full history.

## Troubleshooting

**Some animations don't run, and the compiled CSS has lines containing only a semicolon.**
Helper calls must not end with `;`. The semicolon is copied into the output, and browsers then ignore the next CSS rule.

**Stagger has no visible effect.**
`xy-stagger` only sets delays. Add an animation helper such as `xy-slide-up` for the same selector.

**The compiler says a helper is "undefined for import".**
Check that the name matches exactly, including the `xy-` prefix, in both the import list and the call. If you import by name from a downloaded file, make sure the file is the current version.

**The compiled CSS contains an `@import` comment saying the import failed.**
If you import a downloaded file, use a quoted path such as `from "./motion-kit.fscss"`. A name without quotes makes FSCSS look for a library by that name.

**Passing a duration or easing as an argument doesn't work.**
Helpers take only a selector. Set `--mk-duration` or `--mk-easing` on the element instead.

## Contributing

Contributions are welcome. See [CONTRIBUTING.md](CONTRIBUTING.md) for how to get started.

## Author

Developed by [Ebele](https://github.com/ebele-4a-reason).

[View Motion Kit on GitHub](https://github.com/ebele-4a-reason/Motion-Kit)

## License

Released under the MIT License.
