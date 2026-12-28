// Writes a coded template as a complete Next.js project, for its own public repository.
// Usage: npm run template:export -- dark-admin ../dark-admin
// The folder is emptied first, except for .git and node_modules, so the template repository always equals this one.
import { cpSync, existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import path from "node:path";

const [slug, target] = process.argv.slice(2);
const root = process.cwd();
const { items } = JSON.parse(readFileSync(path.join(root, "registry.json"), "utf8"));
const block = items.find((item) => item.name === slug && item.type === "registry:block");
if (!block || !target) {
  console.error("Usage: npm run template:export -- <template slug> <folder>");
  process.exit(1);
}
const out = path.resolve(root, target);
if (existsSync(out) && readdirSync(out).length > 0 && !existsSync(path.join(out, ".git"))) {
  console.error(`${out} has files in it and is not a git repository. Pick an empty folder.`);
  process.exit(1);
}
if (out === root || root.startsWith(out + path.sep)) {
  console.error("The folder must be outside this repository.");
  process.exit(1);
}

mkdirSync(out, { recursive: true });
for (const name of readdirSync(out)) if (name !== ".git" && name !== "node_modules") rmSync(path.join(out, name), { recursive: true });

const write = (file, text) => {
  mkdirSync(path.dirname(path.join(out, file)), { recursive: true });
  writeFileSync(path.join(out, file), text);
};
const json = (file, value) => write(file, `${JSON.stringify(value, null, 2)}\n`);
const read = (file) => readFileSync(path.join(root, file), "utf8");

// The block and every component it needs, directly or through another component.
const parts = new Map();
const collect = (item) => {
  if (parts.has(item.name)) return;
  parts.set(item.name, item);
  for (const url of item.registryDependencies ?? []) {
    const dependency = items.find((other) => url.endsWith(`/${other.name}.json`));
    if (!dependency) throw new Error(`${item.name} needs ${url}, which is not in registry.json`);
    collect(dependency);
  }
};
collect(block);

for (const item of parts.values()) {
  for (const file of item.files) {
    if (item !== block) write(`src/components/ui/${path.basename(file.path)}`, read(file.path));
    else if (file.target.startsWith("public/")) write(file.target, read(file.path));
    // The pages move from /<slug> to the top of the project.
    else if (file.target.startsWith(`app/${slug}/`)) {
      const page = file.target.slice(`app/${slug}/`.length);
      write(page === "layout.tsx" ? "src/app/(template)/layout.tsx" : `src/app/(template)/${page}`, read(file.path));
    } else write(`src/${file.target}`, read(file.path));
  }
}
const layoutFile = `src/components/${slug}/layout.tsx`;
const layout = readFileSync(path.join(out, layoutFile), "utf8");
if (!layout.includes(`const root = "/${slug}";`)) throw new Error(`${layoutFile} has no root folder to change`);
write(layoutFile, layout.replace(`const root = "/${slug}";`, 'const root = "";'));

write("src/lib/utils.ts", read("src/lib/utils.ts"));
write("src/app/globals.css", read("src/app/globals.css").split("/* Shiki")[0]);
cpSync(path.join(root, "src/app/favicon.ico"), path.join(out, "src/app/favicon.ico"));
write(
  "src/app/layout.tsx",
  `import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  title: { default: ${JSON.stringify(block.title)}, template: ${JSON.stringify(`%s | ${block.title}`)} },
  description: ${JSON.stringify(block.description)},
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={\`\${geistSans.variable} \${geistMono.variable} h-full antialiased\`} suppressHydrationWarning>
      <body className="flex min-h-full flex-col">{children}</body>
    </html>
  );
}
`,
);

const pkg = JSON.parse(read("package.json"));
const pick = (from, names) => Object.fromEntries(names.sort().map((name) => [name, from[name] ?? fail(name)]));
function fail(name) {
  throw new Error(`${name} was not found`);
}
const needed = new Set([...parts.values()].flatMap((item) => item.dependencies ?? []));
json("package.json", {
  name: slug,
  version: "1.0.0",
  private: true,
  license: "MIT",
  scripts: { dev: "next dev", build: "next build", start: "next start", lint: "eslint", typecheck: "tsc --noEmit" },
  dependencies: pick(pkg.dependencies, [...new Set([...needed, "cn", "next", "react", "react-dom", "shadcn", "tw-animate-css"])]),
  devDependencies: pick(pkg.devDependencies, Object.keys(pkg.devDependencies)),
});
const tsconfig = JSON.parse(read("tsconfig.json"));
tsconfig.compilerOptions.paths = { "@/*": ["./src/*"] };
json("tsconfig.json", tsconfig);
write(
  "next.config.ts",
  `import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
`,
);
for (const file of ["components.json", "eslint.config.mjs", ".gitignore", "LICENSE"]) write(file, read(file));
write("README.md", read(`src/templates/${slug}/README.md`));
mkdirSync(path.join(out, ".github"), { recursive: true });
// The screenshot of its gallery card.
const card = read("src/lib/figma-files.ts").match(new RegExp(`src: "(/templates/${slug}-[^"]+)"`))?.[1] ?? fail(`A card picture for ${slug}`);
cpSync(path.join(root, "public", card), path.join(out, ".github/preview.webp"));
console.log(`Wrote ${slug} with ${parts.size - 1} components to ${out}. Run npm install there, then lint, typecheck and build.`);
