# Emmaculate Adiba - Personal Portfolio

A modern, dark-themed personal portfolio built with Next.js, TypeScript, and Tailwind CSS.

## Getting Started

### Prerequisites

- Node.js 18+
- pnpm (install with `npm install -g pnpm` or via corepack)

### Installation

```bash
pnpm install
```

### Development

```bash
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build

```bash
pnpm build
pnpm start
```

## Project Structure

- `src/app/` - Next.js App Router pages and layout
- `src/components/` - Reusable UI components
- `src/app/globals.css` - Global styles

## Customization

- Update your personal information in each component
- Add your photo to `public/IMG_3446.jpg` (or update the path in About.tsx)
- Add your resume PDF to `public/resume.pdf` for the Resume button in the header
- Modify colors in `tailwind.config.ts` and `src/app/globals.css`
