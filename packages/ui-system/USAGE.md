# @gxs-capital/ui-system Usage Guide

This package provides shared UI components and design system utilities for the GXS Capital platform admin applications.

## Installation

The package is already configured as a workspace dependency. In your app's `package.json`:

```json
{
  "dependencies": {
    "@gxs-capital/ui-system": "*"
  }
}
```

## Setup

### 1. Next.js Configuration

Add the package to `transpilePackages` in your `next.config.js`:

```javascript
const nextConfig = {
  transpilePackages: ["@gxs-capital/ui-system"],
  // ... other config
};
```

### 2. Tailwind CSS v4 Setup

With Tailwind CSS v4, configuration is done via CSS. The theme colors are already defined in your app's `globals.css` file using the `@theme` directive. No additional configuration is needed.

Make sure your `postcss.config.js` uses `@tailwindcss/postcss`:

```javascript
module.exports = {
  plugins: {
    "@tailwindcss/postcss": {},
  },
};
```

### 3. Build the Package

Before using in your app, build the UI system package:

```bash
# From root directory
npm run build --filter=@gxs-capital/ui-system

# Or build all packages
npm run build
```

## Creating Components

### Component Structure

Create components in `packages/ui-system/src/` following this structure:

```
packages/ui-system/src/
├── YourComponent/
│   ├── YourComponent.tsx
│   └── index.ts
└── index.ts
```

### Example Component

**`packages/ui-system/src/Button/Button.tsx`:**

```tsx
import React from "react";

export interface ButtonProps {
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "outline-solid";
  size?: "sm" | "md" | "lg";
  onClick?: () => void;
  disabled?: boolean;
  className?: string;
}

export function Button({
  children,
  variant = "primary",
  size = "md",
  onClick,
  disabled = false,
  className = "",
}: ButtonProps) {
  const baseClasses = "font-semibold rounded-lg transition-colors";
  const variantClasses = {
    primary: "bg-gxs-nebula-500 text-white hover:bg-gxs-nebula-600",
    secondary:
      "bg-gxs-cosmos-500 text-gxs-milkyway-500 hover:bg-gxs-cosmos-600",
    outline:
      "border border-gxs-nebula-500 text-gxs-nebula-500 hover:bg-gxs-nebula-50",
  };
  const sizeClasses = {
    sm: "px-3 py-1.5 text-sm",
    md: "px-4 py-2 text-base",
    lg: "px-6 py-3 text-lg",
  };

  return (
    <button
      className={`${baseClasses} ${variantClasses[variant]} ${sizeClasses[size]} ${className}`}
      onClick={onClick}
      disabled={disabled}
    >
      {children}
    </button>
  );
}
```

**`packages/ui-system/src/Button/index.ts`:**

```tsx
export { Button } from "./Button";
export type { ButtonProps } from "./Button";
```

**Update `packages/ui-system/src/index.ts`:**

```tsx
export { Button } from "./Button";
export type { ButtonProps } from "./Button";
```

### Exporting Components

Always export components from the main `index.ts` file:

```tsx
// packages/ui-system/src/index.ts
export { Button } from "./Button";
export { TextField } from "./TextField";
export { SelectField } from "./SelectField";
// ... other exports
```

## Using Components in Your App

### Import Components

```tsx
import { Button, TextField, SelectField } from "@gxs-capital/ui-system";
```

### Example Usage

```tsx
"use client";

import { Button, TextField } from "@gxs-capital/ui-system";

export default function MyPage() {
  return (
    <div className="p-4">
      <TextField
        label="Email"
        name="email"
        type="email"
        placeholder="Enter your email"
      />
      <Button variant="primary" size="md">
        Submit
      </Button>
    </div>
  );
}
```

## Design Tokens / Theme

### Colors

The UI system color palette is defined in your app's `globals.css` file using Tailwind CSS v4's `@theme` directive. These colors are available as Tailwind utility classes:

- `gxs-nebula-*` - Primary brand colors (50, 100, 300, 500, 600, 700)
- `gxs-cosmos-*` - Secondary colors (100, 500)
- `gxs-milkyway-*` - Text/foreground colors (100, 300, 500)
- `gxs-eggplant-*` - Background colors (500)
- `gxs-faded-text` - Muted text colors
- `gxs-homecard-primary` - Homecard primary color
- `gxs-homecard-border` - Homecard border color
- `gxs-welcome-bg` - Welcome page background

### Using Theme Colors

```tsx
<div className="bg-gxs-nebula-500 text-gxs-milkyway-500">
  Content with theme colors
</div>
```

All theme colors are defined in `apps/wca-ui-portal/src/app/globals.css` using the `@theme` block.

## Development Workflow

### 1. Create Component

Create your component in `packages/ui-system/src/YourComponent/`

### 2. Export Component

Add export to `packages/ui-system/src/index.ts`

### 3. Build Package

```bash
npm run build --filter=@gxs-capital/ui-system
```

### 4. Use in App

Import and use in your app:

```tsx
import { YourComponent } from "@gxs-capital/ui-system";
```

### 5. Watch Mode (Development)

For active development, use watch mode:

```bash
npm run dev --filter=@gxs-capital/ui-system
```

This will rebuild the package automatically when you make changes.

## TypeScript Support

All components should be written in TypeScript with proper type definitions. Export types along with components:

```tsx
// Component file
export interface ComponentProps {
  // props
}

export function Component(props: ComponentProps) {
  // implementation
}

// index.ts
export { Component } from "./Component";
export type { ComponentProps } from "./Component";
```

## Best Practices

1. **Consistent Styling**: Use Tailwind classes and theme colors
2. **Accessibility**: Include proper ARIA attributes and keyboard navigation
3. **Type Safety**: Export TypeScript types for all props
4. **Documentation**: Add JSDoc comments for complex components
5. **Testing**: Consider adding unit tests for reusable components
6. **Responsive**: Design components to work on mobile and desktop

## Common Components to Create

Here are some components you might want to create:

- ✅ Button (with variants and sizes)
- ✅ TextField (input with label and error states)
- ✅ SelectField (dropdown with label)
- ✅ Card (container component)
- ✅ Toast/Notification (for user feedback)
- ✅ Modal/Dialog
- ✅ Table
- ✅ Form components
- ✅ Loading states
- ✅ Icons

## Troubleshooting

### Component not found

- Make sure you've built the package: `npm run build --filter=@gxs-capital/ui-system`
- Check that the component is exported in `src/index.ts`
- Verify the import path matches the export name

### Styles not applying

- Ensure your app's `globals.css` includes the theme colors in the `@theme` block
- Check that `postcss.config.js` uses `@tailwindcss/postcss`
- Rebuild the package after theme changes

### Type errors

- Make sure TypeScript types are exported
- Run `npm run type-check` to verify types
- Check that your app's TypeScript config includes the package

## Contributing

When adding new components:

1. Follow the existing component structure
2. Use theme colors defined in your app's `globals.css` (via Tailwind utility classes)
3. Export types and components properly
4. Update this documentation
5. Test in a consuming app before committing

---

**Last Updated:** $(date)
**Package Version:** 0.0.0
