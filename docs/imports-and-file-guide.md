# Imports and File Guide

This note explains the files that were touched, why the imports use `@/app/...`, and how to check the project after changes.

## Main Rule

In this project, `tsconfig.json` has this alias:

```json
"paths": {
  "@/*": ["./*"]
}
```

That means `@/` points to the project root:

```txt
d:\projects\next-js\portfolio
```

Your source files are inside the `app` folder, so imports must include `app`:

```ts
import { SectionHeading } from "@/app/components/ui/SectionHeading";
```

This works because the real file path is:

```txt
app/components/ui/SectionHeading.tsx
```

If you write this:

```ts
import { SectionHeading } from "@/components/ui/SectionHeading";
```

TypeScript looks for:

```txt
components/ui/SectionHeading.tsx
```

That folder does not exist at the project root, so VS Code shows a red underline.

## Files

### `tsconfig.json`

This file tells TypeScript how to understand the project.

Important part:

```json
"paths": {
  "@/*": ["./*"]
}
```

Why it is like this:

- You asked to keep the JSON config unchanged.
- So code imports must use `@/app/...`.
- `@/` means project root, not the `app` folder.

### `app/components/ui/SectionHeading.tsx`

This file exports the reusable section heading component:

```ts
export function SectionHeading({ label, title }: SectionHeadingProps) {
  return (...)
}
```

Where it is used:

- `app/components/sections/About.tsx`
- `app/components/sections/Skills.tsx`
- `app/components/sections/Projects.tsx`

Why it exists:

- These sections all need the same heading style.
- Instead of repeating the same heading JSX in every file, they import one shared component.

Example:

```tsx
<SectionHeading label="About" title="Backend-focused developer" />
```

### `app/components/sections/About.tsx`

This file renders the About section.

Important import:

```ts
import { SectionHeading } from "@/app/components/ui/SectionHeading";
```

Why:

- `SectionHeading.tsx` is inside `app/components/ui`.
- Because `@/` points to the project root, the import path must include `app`.

Where it is used:

```ts
import { About } from "@/app/components/sections/About";
```

inside:

```txt
app/page.tsx
```

### `app/components/sections/Skills.tsx`

This file renders the Skills section.

Important imports:

```ts
import { skills } from "@/app/data/skills";
import { SectionHeading } from "@/app/components/ui/SectionHeading";
```

Why:

- `skills` comes from the data file.
- `SectionHeading` comes from the shared UI file.
- Both files are inside `app`, so both imports start with `@/app/...`.

### `app/components/sections/Projects.tsx`

This file renders the Projects section.

Important imports:

```ts
import { projects } from "@/app/data/projects";
import { ProjectCard } from "@/app/components/ui/ProjectCard";
import { SectionHeading } from "@/app/components/ui/SectionHeading";
```

Why:

- `projects` is the list of project data.
- `ProjectCard` displays each project.
- `SectionHeading` displays the section title.

### `app/page.tsx`

This is the homepage route.

It imports all sections:

```ts
import { About } from "@/app/components/sections/About";
import { Contact } from "@/app/components/sections/Contact";
import { Hero } from "@/app/components/sections/Hero";
import { Projects } from "@/app/components/sections/Projects";
import { Skills } from "@/app/components/sections/Skills";
```

Why:

- `page.tsx` combines all page sections into one homepage.
- Each section file lives inside `app/components/sections`.

### `app/layout.tsx`

This is the root layout for the app.

Important imports:

```ts
import { Navbar } from "@/app/components/navbar";
import { Footer } from "@/app/components/footer";
```

Why:

- `Navbar` and `Footer` appear around every page.
- The real files are `app/components/navbar.tsx` and `app/components/footer.tsx`.

### `app/components/navbar.tsx`, `footer.tsx`, `Hero.tsx`, `Contact.tsx`

These files import shared site information:

```ts
import { siteConfig } from "@/app/lib/constants";
```

Why:

- `siteConfig` stores repeated values such as name, email, and role.
- Keeping these values in one file makes updates easier.

## How To Test

Use `.cmd` on Windows PowerShell because normal `npm` and `npx` may be blocked by execution policy.

Check TypeScript errors:

```powershell
npx.cmd tsc --noEmit
```

Check lint errors:

```powershell
npm.cmd run lint
```

Build the project:

```powershell
npm.cmd run build
```

If build fails with an `.next` permission error, close the running Next.js dev server and try again. That usually means a Node process is locking files inside `.next`.

## Quick Memory Rule

Because your config says:

```json
"@/*": ["./*"]
```

Use:

```ts
@/app/...
```

for files inside the `app` folder.
