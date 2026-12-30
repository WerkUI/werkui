# Contributing to WerkUI

Thanks for helping. Small fixes can go straight to a pull request. For a new component or a larger change, please open an issue first, so we can agree on the design before you build it.

## Run the project

```bash
npm install
npm run dev          # docs site at http://localhost:3000
```

## How it fits together

- `src/registry/werkui/` holds each component, with a demo in `examples/` and ready-made sections in `blocks/`.
- `registry.json` lists the installable items. `public/r/*.json` is generated from it, so never edit those files by hand.
- `src/lib/components-registry.ts` drives the docs pages (title, props, demo).
- `src/app/` is the website.

## Add a component

1. Create `src/registry/werkui/<name>.tsx` and `src/registry/werkui/examples/<name>-demo.tsx`.
2. Add an entry to `registry.json`, including `dependencies` and any `css` keyframes.
3. Add it to `src/lib/components-registry.ts`.
4. Run `npm run registry:build` and commit the changes in `public/r`.

## Component rules

- **Theme tokens only.** Use `bg-card`, `text-muted-foreground` and so on, never fixed colours.
- **Light, dark and mobile.** Check both modes, and widths from 375 px to 1280 px. Nothing may overflow.
- **Accessible.** Use semantic elements, keep focus styles visible and respect reduced motion.
- **Few dependencies.** React, Tailwind CSS v4, `cn()`, `lucide-react`, and `motion` only when an animation needs it. Anything else needs a reason and an entry in [THIRD-PARTY.md](./THIRD-PARTY.md).
- **Self-contained.** A component must not import from `src/components/site/`.

## Before you open a pull request

```bash
npm run registry:build
npm run lint
npm run typecheck
npm run build
```

CI runs the same checks on every pull request, and fails if `public/r` is out of date. Keep each pull request to one change, and add a screenshot if it changes how something looks.

By contributing, you agree that your work is released under the [MIT license](./LICENSE).
