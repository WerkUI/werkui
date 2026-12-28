# Elegant

A free shop dashboard template for Next.js, light by default with a dark mode. Built with React, Tailwind CSS v4 and [WerkUI](https://www.werkui.com), the open source design system for SaaS and AI platforms.

[Live preview](https://www.werkui.com/live/elegant) · [Template page](https://www.werkui.com/templates/elegant) · [Free Figma file](https://www.figma.com/community/file/1338165781528249556/free-admin-dashboard)

![The dashboard page of Elegant](.github/preview.webp)

## Start

```bash
npm install
npm run dev
```

Then open http://localhost:3000. Or put your own copy online: [Deploy with Vercel](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2FWerkUI%2Felegant).

Already have a Next.js project with shadcn/ui? Add only the pages and components:

```bash
npx shadcn@latest add https://www.werkui.com/r/elegant.json
```

## Pages

| Address | Page |
|---|---|
| `/` | Dashboard: sales, orders, revenue, visitors, best sellers |
| `/sales` | Sales: order values, earnings, yearly goal, sales by country |
| `/customers` | Customers: search, filter, profile, add a customer |
| `/sign-in`, `/sign-up`, `/forgot-password` | Account pages |

All numbers and names are sample data. The forms check the input and move on. They are not connected to a backend, so add your own before you go live.

## Make it yours

| What | Where |
|---|---|
| Numbers, names, products and orders | `src/components/elegant/data.ts` |
| Colours, light and dark | `src/components/elegant/theme.ts` |
| Menu and page frame | `src/components/elegant/layout.tsx` |
| Logo and product name | `src/components/elegant/ui.tsx` |
| Charts, cards, tables and forms | `src/components/ui/` |

## Help and changes

This repository is generated from the [WerkUI repository](https://github.com/WerkUI/werkui). Please open issues and pull requests there, so a fix reaches every template. If Elegant saved you time, a star on [WerkUI](https://github.com/WerkUI/werkui) helps others find it.

## License

MIT, free for personal and commercial work. The brand icons are from [Simple Icons](https://simpleicons.org) (CC0).
