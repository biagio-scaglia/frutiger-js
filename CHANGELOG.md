# Changelog

All notable changes to the **Frutiger.js** design system and libraries will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

---

## [Unreleased]

### Added

- `Dropdown`: arrow, Home and End keyboard navigation, plus a `closeOnSelect` prop.
- `Modal`: `footer` slot. `Drawer`: `closeOnEsc`.
- `Checkbox`: `indeterminate`. `Progress`: `isIndeterminate`, and `showLabel` on the linear variant.
- `Dropzone`: `onFilesRejected`. `StartMenu`: `userSubtitle` and `onLock`.
- `ToastProvider`: auto-dismiss pauses while the stack is hovered or focused.
- `Avatar`: falls back to initials when the image fails to load.
- `@frutiger.js/react` is now marked `'use client'` for React Server Components frameworks.
- CSS for `StatCard` variants and for `Glass` `blur` and `border={false}`, which had no styles.

### Changed

- `Dropdown` closes after an item is chosen. Pass `closeOnSelect={false}` for the old behaviour.
- `Drawer` renders in a portal on `document.body`.
- `StartMenu` no longer shows the "Frutiger Aero User" caption or the Lock button by default.
- `AeroBackgroundFX` and `WaterRipple` turn off, and `GrassField` stops animating, under `prefers-reduced-motion`.

### Fixed

- Focus trap: `tabindex="-1"` controls no longer break Tab wrapping, and nested dialogs no longer fight over focus, Escape or the body scroll lock.
- `Modal` stays open when a press inside it is released on the backdrop.
- `Stack direction="row"` was overridden by the column default.
- `StartMenu` can be closed from the Start orb.
- `SegmentedControl` moves focus with the selection; it and `Tabs` stay keyboard-reachable with no selection.
- `Switch`: clicking the visible label toggles it, and non-string labels name the control.
- `Dropzone` applies `accept` and `multiple` to dropped files and keeps caller event handlers.
- `Input`, `Textarea` and `Select` merge `aria-describedby`, and `Input` no longer references a hidden helper.
- `Progress` handles `max={0}` and keeps its size with a `style` prop; `status` applies to the circular variant.
- `Slider` shows the clamped value and sets `aria-valuetext`. `Tooltip` closes on Escape.
- `GalleryItem` ignores keys from nested controls. `GalleryGrid` honours `minWidth` without `cols`.
- `Grid` `minChildWidth` no longer overflows narrow containers. `Navbar` mobile menu ids are unique.
- `AvatarGroup` applies `size` to its avatars, and `useToast` consumers no longer re-render on every toast.

---

## [0.1.0] - 2026-09-19

### Added

- **`@frutiger-js/core`**:
  - CSS Cascade Layer architecture (`@layer fj.reset, fj.tokens, fj.base, fj.utilities, fj.components, fj.themes`).
  - Comprehensive Design Token system with HSL scales: `Sky`, `Ocean`, `Grass`, `Leaf`, `Water`, `Sun`, `Berry`, and `Neutrals`.
  - Core component stylesheets: `button`, `card`, `input`, `textarea`, `select`, `checkbox`, `radio`, `switch`, `badge`, `alert`, `tooltip`, `modal`, `tabs`, `accordion`, `progress`, `spinner`, `avatar`, `breadcrumb`, `navbar`, `sidebar`, `slider`, `divider`, `scroll-area`, `dropzone`, `skeleton`, `window-frame`, `gallery`, `stat-card`, `faq`.
  - Specular glass reflections, acrylic blurs, and naturalistic gradients.
- **`@frutiger-js/react`**:
  - Full suite of accessible, typed React 18/19 components.
  - Strict TypeScript definitions with `.d.ts` declaration bundling via `vite-plugin-dts`.
  - Tactile skeuomorphic components: `WindowFrame` (Vista / 7 Aero glass window), `GalleryGrid` & `GalleryItem` (media archive), `StatCard` (metrics & trends), `FaqList` & `FaqItem` (`<details>` / `<summary>`), `ScrollArea`, `Dropzone`, `Skeleton`.
  - Complete Aero vector icon suite: `IconSun`, `IconWater`, `IconLeaf`, `IconCloud`, `IconMusic`, `IconPlay`, `IconPause`, `IconCheck`, `IconClose`, `IconChevronDown`, `IconSearch`, `IconInfo`, `IconAlertTriangle`, `IconSparkles`, `IconMenu`.
  - 16 test suites (33 tests) passing with Vitest and React Testing Library.
- **`@frutiger-js/playground`**:
  - Interactive Web 2.0 demonstration application with component matrix, viewport simulation lab, Vista window explorer, archive media gallery, and live token inspector.
- **Documentation & Open Source**:
  - [`docs/components.md`](docs/components.md): Comprehensive API reference and props tables.
  - [`docs/responsive.md`](docs/responsive.md): Fluid-first continuum architecture guidelines.
  - `CONTRIBUTING.md`, `CODE_OF_CONDUCT.md`, `SECURITY.md`, `LICENSE`.
