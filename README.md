<p align="center">
  <img src="Assets/file_00000000f2208210873a978f0c522064.png" alt="Motion Kit logo" width="160">
</p>

# Motion Kit

Motion Kit is a reusable animation library for [FSCSS](https://fscss.onrender.com).
It gives you ready-made helpers for entrance animations and hover effects, all customizable through CSS variables, so you never have to rewrite the same keyframes again.

**Version 0.1.1**

<p align="center">
  <a href="https://motion-kit-17.vercel.app/">
    <strong>Visit Motion Kit</strong>
  </a>
</p>

## Contents

- [Features](#features)
- [Requirements](#requirements)
- [Getting Started](#getting-started)
- [Example](#example)
- [Helper Reference](#helper-reference)
- [Customization](#customization)
- [Troubleshooting](#troubleshooting)
- [Author](#author)

## Features

- Five reusable helpers: shared settings, fade in, slide up, hover lift, and stagger
- Duration, easing, distance, and stagger delay controlled with CSS custom properties
- Import everything at once, or only the helpers you need
- Compiles to plain CSS, with no JavaScript at runtime
- Every helper name starts with `xy-` to avoid naming conflicts

| Helper                    | What it does                                  |
|---------------------------|-----------------------------------------------|
| `xy-motion-root`          | Defines the shared motion settings            |
| `xy-fade-in(selector)`    | Fades the selected elements in                |
| `xy-slide-up(selector)`   | Fades and slides the selected elements up     |
| `xy-hover-lift(selector)` | Lifts the selected elements slightly on hover |
| `xy-stagger(selector, n)` | Adds increasing delay to each child           |

## Requirements

- FSCSS (tested with version 1.2.6)
- The `fscss` CLI tool:

```bash
npm install -g fscss
```

## Getting Started

### 1. Import the library

**Import everything:**

```fscss
@import((*) from "motion-kit")
```

**Selective import:**

```fscss
@import((xy-motion-root, xy-fade-in, xy-hover-lift) from "motion-kit")
```

> When using selective import, you must also register the root and any required keyframes yourself.

### 2. Apply the helpers

```fscss
@xy-fade-in(.box)
@xy-slide-up(.card)
@xy-hover-lift(.card)
@xy-stagger(.items > .card, 4)
```

> Do not put a semicolon after a helper call.

### 3. Write your HTML

```html
<div class="box">Fade In Box</div>

<div class="items">
  <div class="card">Card 1</div>
  <div class="card">Card 2</div>
  <div class="card">Card 3</div>
  <div class="card">Card 4</div>
</div>
```

### 4. Compile

```bash
fscss your-file.fscss your-file.css
```

Then link the compiled CSS in your HTML:

```html
<link rel="stylesheet" href="your-file.css">
```

## Example

```fscss
@import((*) from "motion-kit")

@xy-fade-in(.box)
@xy-slide-up(.card)
@xy-hover-lift(.card)
@xy-stagger(.items > .card, 4)
```

## Helper Reference

### `xy-motion-root`

Defines the shared settings:

```css
--motion-duration: 300ms;
--motion-ease: cubic-bezier(0.2, 0.8, 0.2, 1);
--motion-distance: 1rem;
--motion-stagger-delay: 80ms;
```

### `xy-fade-in(selector)`

Fades elements from transparent to fully visible.

### `xy-slide-up(selector)`

Fades elements in while sliding them up from below.

### `xy-hover-lift(selector)`

Slightly lifts the element on hover.

### `xy-stagger(selector, n:8)`

Adds increasing `animation-delay` to each matching child.
The second argument controls how many positions to generate (default is 8).

## Customization

Override the shared variables in your own stylesheet:

```css
:root {
  --motion-duration: 500ms;
  --motion-ease: ease-in-out;
  --motion-distance: 2rem;
  --motion-stagger-delay: 120ms;
}
```

You can also set a duration on a specific element:

```css
.element {
  --mk-duration: 600ms;
}
```

## Troubleshooting

**Animations not working, and only semicolons in the CSS**
Remove the semicolon after helper calls.

**Helper is "undefined for import"**
Make sure the name (including the `xy-` prefix) matches exactly.

## Author

Developed by Ebele.
[View on GitHub](https://github.com/)
