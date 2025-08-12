# @neopto/ui

Reusable React components with a tiny design system baked in.

- **Zero setup for consumers**: install, import CSS once, and use.
- **Dual build**: ESM + CJS + TypeScript types.
- **No Tailwind required** in the app (CSS is precompiled).

## Install

```bash
pnpm add @neopto/ui
# or: npm i @neopto/ui / yarn add @neopto/ui
```

**Peer deps**  
- react >=18 <20  
- react-dom >=18 <20

## Usage (Next.js)

**App Router (app/)**

```tsx
// app/layout.tsx
import "@neopto/ui/dist/index.css";
import { Button } from "@neopto/ui";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <div className="p-6">
          <Button>Click me</Button>
        </div>
        {children}
      </body>
    </html>
  );
}
```

**Pages Router (pages/)**

```tsx
// pages/_app.tsx
import "@neopto/ui/dist/index.css";
import type { AppProps } from "next/app";

export default function App({ Component, pageProps }: AppProps) {
  return <Component {...pageProps} />;
}
```

Then use components anywhere:

```tsx
import { Button, Input } from "@neopto/ui";

export default function Example() {
  return (
    <div className="space-y-4">
      <Button variant="primary">Save</Button>
      <Button variant="ghost">Cancel</Button>
      <Input label="Email" placeholder="you@example.com" />
    </div>
  );
}
```

## API (quick)

```tsx
<Button
  variant="primary" | "ghost" | "danger"
  size="sm" | "md" | "lg"
  isLoading
>
  Submit
</Button>

<Input
  label="Email"
  placeholder="you@example.com"
  error="Invalid email"
/>
```

## Local development

```bash
pnpm dev      # Storybook at http://localhost:6006
pnpm build    # dist/index.{mjs,js,d.ts,css}
pnpm test     # (if you add tests)
```

## Publish

Add (optional) to `package.json`:

```json
"publishConfig": { "access": "public" }
```

Then:

```bash
npm login
npm publish --access public
```

## How it works

- Source uses Tailwind-style utility classes; the **library** compiles them to `dist/index.css` during build.
- Consumers import that CSS once; no Tailwind/PostCSS needed in the app.
- `exports` field maps:
  - ESM: `dist/index.mjs`
  - CJS: `dist/index.js`
  - Types: `dist/index.d.ts`

## Troubleshooting

- **Styles not applied** → Ensure `import "@neopto/ui/dist/index.css";` is included once (root).
- **Build tool complains about CSS from node_modules** → Import the CSS in your app’s top-level (as above). Next.js supports this out of the box.
- **React version conflicts** → App must provide React per peer deps.
