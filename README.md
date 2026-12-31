<p align="center">
  <a href="https://www.werkui.com">
    <img src="src/app/opengraph-image.png" alt="WerkUI: open source design system for SaaS and AI platforms" width="840">
  </a>
</p>

<h1 align="center">WerkUI</h1>

<p align="center">
  116 React components, 30 ready-made blocks and 2 full dashboard templates for SaaS and AI products.<br>
  Copy the code, own it, change anything. Free and MIT licensed.
</p>

<p align="center">
  <a href="https://www.werkui.com/docs/components"><strong>Components</strong></a> ·
  <a href="https://www.werkui.com/blocks"><strong>UI Blocks</strong></a> ·
  <a href="https://www.werkui.com/templates"><strong>Templates</strong></a> ·
  <a href="https://www.werkui.com/docs"><strong>Docs</strong></a> ·
  <a href="https://www.figma.com/design/N9WyqKrW3tWkKZWKrutSTd/WerkUI-Free"><strong>Figma</strong></a>
</p>

## Quick start

You need a React project with Tailwind CSS v4 and shadcn/ui (`npx shadcn@latest init`). Then add any component:

```bash
npx shadcn@latest add https://www.werkui.com/r/kpi-card.json
```

The source lands in your project, along with any npm packages and CSS animations it needs. There is no WerkUI package to install or keep up to date.

## Free templates

<table>
  <tr>
    <td width="50%"><a href="https://www.werkui.com/templates/dark-admin"><img src="public/templates/dark-admin-mockup-dark-light.webp" alt="Dark Admin dashboard in dark and light mode"></a></td>
    <td width="50%"><a href="https://www.werkui.com/templates/elegant"><img src="public/templates/elegant-mockup-dark-light.webp" alt="Elegant dashboard in light and dark mode"></a></td>
  </tr>
  <tr>
    <td><strong>Dark Admin</strong><br>Analytics, sales, e-commerce and sign-in screens.<br><a href="https://www.werkui.com/live/dark-admin">Live preview</a> · <a href="https://github.com/WerkUI/dark-admin">Code</a></td>
    <td><strong>Elegant</strong><br>Dashboard, sales, customers and sign-in screens.<br><a href="https://www.werkui.com/live/elegant">Live preview</a> · <a href="https://github.com/WerkUI/elegant">Code</a></td>
  </tr>
  <tr>
    <td><a href="https://www.werkui.com/templates/mint"><img src="public/templates/mint-mockup-dark-light.webp" alt="Mint dashboard in light and dark mode"></a></td>
    <td><strong>Mint</strong><br>Dashboard, orders, task board, calendar and sign-in screens.<br><a href="https://www.werkui.com/live/mint">Live preview</a> · <a href="https://github.com/WerkUI/mint">Code</a></td>
  </tr>
</table>

## What you get

- **Dashboards:** KPI cards, area, bar and donut charts, data tables, sidebars.
- **AI interfaces:** prompt input, model selector, prompt suggestions, chat screens.
- **Landing pages:** heroes, bento grids, pricing, testimonials, FAQs, footers.
- **Base components:** buttons, selects, date pickers, drawers, file upload and more.

Everything works in light and dark mode, adapts to phones, and takes its colours from your theme tokens.

## Use it with an AI agent

WerkUI works with Claude Code, Cursor, Codex and other coding agents. Paste this into yours:

```text
Build this page with WerkUI, a React and Tailwind CSS design system.
Read https://www.werkui.com/llms.txt for the list of components.
Install what you need with the shadcn CLI and use theme tokens only.
```

For the MCP server and the `@werkui` registry, see the [agent setup](https://www.werkui.com/docs/agents).

## Contributing

Bug reports, fixes and component ideas are welcome. [CONTRIBUTING.md](./CONTRIBUTING.md) explains how to run the project and add a component.

If WerkUI saves you time, a star helps other people find it.

## License

[MIT](./LICENSE). Made by [Malik Ali](https://malikali.de). Dependencies and their licenses are listed in [THIRD-PARTY.md](./THIRD-PARTY.md). WerkUI is not affiliated with shadcn/ui, Vercel, Tailwind Labs or Magic UI.
