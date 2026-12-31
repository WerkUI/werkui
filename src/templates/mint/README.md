# Mint

A free admin dashboard template for Next.js, light by default with a dark mode. Built with React, Tailwind CSS v4 and [WerkUI](https://www.werkui.com), the open source design system for SaaS and AI platforms.

[Live preview](https://www.werkui.com/live/mint) · [Template page](https://www.werkui.com/templates/mint) · [Free Figma file](https://www.figma.com/community/file/1244293267600418871/free-admin-dashboard-ui-kit)

![The dashboard page of Mint](.github/preview.webp)

## Start

```bash
npm install
npm run dev
```

Then open http://localhost:3000. Or put your own copy online: [Deploy with Vercel](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2FWerkUI%2Fmint).

Already have a Next.js project with shadcn/ui? Add only the pages and components:

```bash
npx shadcn@latest add https://www.werkui.com/r/mint.json
```

## Pages

| Address | Page |
|---|---|
| `/` | Dashboard: active users, earnings, key numbers, sales against a goal |
| `/orders` | Orders: search, filter, delivery steps, customer |
| `/board` | Board: tasks in columns, move them, add new ones |
| `/calendar` | Calendar: a month with events, what comes next |
| `/sign-in`, `/sign-up`, `/forgot-password` | Account pages |

All numbers and names are sample data. The forms check the input and move on. They are not connected to a backend, so add your own before you go live.

## Make it yours

| What | Where |
|---|---|
| Numbers, names, orders, tasks and events | `src/components/mint/data.ts` |
| Colours, light and dark | `src/components/mint/theme.ts` |
| Menu and page frame | `src/components/mint/layout.tsx` |
| Logo and product name | `src/components/mint/ui.tsx` |
| Charts, cards, tables and forms | `src/components/ui/` |

## Help and changes

This repository is generated from the [WerkUI repository](https://github.com/WerkUI/werkui). Please open issues and pull requests there, so a fix reaches every template. If Mint saved you time, a star on [WerkUI](https://github.com/WerkUI/werkui) helps others find it.

## License

MIT, free for personal and commercial work. The brand icons are from [Simple Icons](https://simpleicons.org) (CC0).
