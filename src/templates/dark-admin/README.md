# Dark Admin

A free dashboard template for Next.js, dark by default with a light mode. Built with React, Tailwind CSS v4 and [WerkUI](https://www.werkui.com), the open source design system for SaaS and AI platforms.

[Live preview](https://www.werkui.com/live/dark-admin) · [Template page](https://www.werkui.com/templates/dark-admin) · [Free Figma file](https://www.figma.com/community/file/1325597018063319916/free-dark-admin-dashboards)

![The analytics page of Dark Admin](.github/preview.webp)

## Start

```bash
npm install
npm run dev
```

Then open http://localhost:3000. Or put your own copy online: [Deploy with Vercel](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2FWerkUI%2Fdark-admin).

Already have a Next.js project with shadcn/ui? Add only the pages and components:

```bash
npx shadcn@latest add https://www.werkui.com/r/dark-admin.json
```

## Pages

| Address | Page |
|---|---|
| `/` | Analytics: visitors, traffic sources, busiest hours, monthly goal |
| `/sales` | Sales: bookings, transactions, recent orders, earnings |
| `/ecommerce` | E-commerce: revenue, customers, orders, stock |
| `/sign-in`, `/sign-up`, `/forgot-password` | Account pages |

All numbers and names are sample data. The forms check the input and move on. They are not connected to a backend, so add your own before you go live.

## Make it yours

| What | Where |
|---|---|
| Numbers, names and orders | `src/components/dark-admin/data.ts` |
| Colours, light and dark | `src/components/dark-admin/theme.ts` |
| Menu and page frame | `src/components/dark-admin/layout.tsx` |
| Logo and product name | `src/components/dark-admin/ui.tsx` |
| Charts, cards, table and form | `src/components/ui/` |

## Help and changes

This repository is generated from the [WerkUI repository](https://github.com/WerkUI/werkui). Please open issues and pull requests there, so a fix reaches every template. If Dark Admin saved you time, a star on [WerkUI](https://github.com/WerkUI/werkui) helps others find it.

## License

MIT, free for personal and commercial work. The flags are from [circle-flags](https://github.com/HatScripts/circle-flags) (MIT) and the brand icons from [Simple Icons](https://simpleicons.org) (CC0).
