# CMS Design System

A lightweight, accessible, and production-ready Design System built specifically for Content Management Systems (CMS) and content-heavy interfaces.

## Why this exists

Most general-purpose design systems (Material, Ant Design, Chakra, etc.) are optimized for apps and dashboards.  
CMS interfaces have different needs:

- Dense content editing experiences
- Flexible layout systems for structured content
- Strong focus on accessibility for long-form content
- Consistent form controls for metadata & taxonomies
- Predictable spacing and typography for editorial UIs

This design system fills that gap.

## Features

- Design tokens (color, spacing, typography, elevation)
- Accessible base components (Button, Input, Card, etc.)
- CMS-oriented patterns (content blocks, metadata forms, media pickers)
- Fully typed (TypeScript)
- Framework-agnostic core + React bindings
- Dark mode support

## Quick Start

```bash
npm install cms-design-system
# or
yarn add cms-design-system
```

```tsx
import { Button, Input, Card } from 'cms-design-system';

function Example() {
  return (
    <Card>
      <Input label="Title" placeholder="Enter post title" />
      <Button variant="primary">Publish</Button>
    </Card>
  );
}
```

## Project Structure

```
src/
├── components/     # UI components
├── tokens/         # Design tokens
└── styles/         # Global styles & utilities
```

## Status

Currently in active development.  
Contributions and feedback are welcome.

## License

MIT
