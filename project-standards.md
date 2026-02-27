# Project Structure and Code Organization Rules

## Component Structure

### Shared Components (src/components/)

When creating shared components that can be used across the project:

**Directory Structure:**

```
src/components/
  └── component-name/
      ├── index.ts                    # Clean export of component
      ├── component-name.view.tsx     # Main component file with JSX and logic
      ├── component-name.types.ts    # All TypeScript types for this component
      └── components/                 # Nested components (if needed)
          └── nested-component/
              ├── index.ts
              ├── nested-component.view.tsx
              └── nested-component.types.ts
```

**Rules:**

- Component folder names use kebab-case (hyphens)
- Main component logic goes in `{component-name}.view.tsx`
- All types go in `{component-name}.types.ts`
- Export component from `index.ts` for clean imports
- All components must be arrow functions with named exports
- Nested components follow the same structure

**Example:**

```typescript
// src/components/user-card/user-card.view.tsx
import type { UserCardProps } from "@/components/user-card/user-card.types";

export const UserCard = ({ name, email }: UserCardProps) => {
  return <div>...</div>;
};

// src/components/user-card/index.ts
export { UserCard } from "@/components/user-card/user-card.view";

// src/components/user-card/user-card.types.ts
export interface UserCardProps {
  name: string;
  email: string;
}
```

### Feature-Specific Components (src/features/)

When creating components specific to a route that are NOT reusable:

**Directory Structure:**

```
src/features/
  └── route-name/
      └── components/
          └── component-name/
              ├── index.ts
              ├── component-name.view.tsx
              ├── component-name.types.ts
              └── components/  # Nested if needed
```

**Rules:**

- Feature and component folder names use kebab-case (hyphens)
- Route-specific components go in `src/features/{route-name}/components/`
- Main component in `{component-name}.view.tsx`, types in `{component-name}.types.ts`
- Follow the same structure as shared components
- These components should only be used within their specific route

## Hooks Structure (src/hooks/)

**Directory Structure:**

```
src/hooks/
  └── hook_name/
      ├── index.ts    # Main hook logic
      └── types.ts    # Hook-related types
```

**Rules:**

- Each hook gets its own folder
- Main logic in `index.ts`
- Types separated in `types.ts`

## Providers Structure (src/providers/)

**Directory Structure:**

```
src/providers/
  └── provider_name/
      ├── index.ts    # Main provider logic
      └── types.ts    # Provider-related types
```

**Rules:**

- Each provider gets its own folder
- Main logic in `index.ts`
- Types separated in `types.ts`

## Lib/Utilities Structure (src/lib/)

**Directory Structure:**

```
src/lib/
  └── utility_name/
      ├── index.ts    # Main utility logic
      └── types.ts    # Utility-related types
```

**Rules:**

- Each utility/library module gets its own folder
- Main logic in `index.ts`
- Types separated in `types.ts`

## General Code Style Rules

1. **File Naming:** Use kebab-case (hyphens) for folder and file names. Component view and types files are named `{component-name}.view.tsx` and `{component-name}.types.ts`
2. **Component Style:** All components must be arrow functions with named exports
3. **Comments:** Minimal comments - only add when truly necessary for complex logic
4. **No Documentation Files:** Do not create .md files inside feature/component folders
5. **Type Organization:** Always separate types into dedicated `{component-name}.types.ts` files
6. **Clean Exports:** Always use `index.ts` for clean, simple imports
7. **Import Aliases - CRITICAL:** ALWAYS use `@/` import alias for ALL local module imports, even within the same folder. NEVER use relative imports like `./` or `../`
8. **Import Order - CRITICAL:** Imports must be ordered as follows:
   - Third-party packages (React, libraries, etc.)
   - Local modules (components, hooks, utils)
   - Type imports (using `import type`)
   - CSS/Style imports (always last)
9. **Icons - CRITICAL:** ALWAYS use Lucide React icons. NEVER use inline SVG tags in view.tsx files. If no suitable Lucide icon exists, create a custom icon component in a separate file and import it

## Import Examples

```typescript
// ✅ CORRECT - Proper import order and @/ alias usage
// src/components/user-card/user-card.view.tsx

// 1. Third-party imports first
import { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";

// 2. Local module imports
import { UserAvatar } from "@/components/user_avatar";
import { useAuth } from "@/hooks/use_auth";
import { formatDate } from "@/lib/date_utils";

// 3. Type imports
import type { UserCardProps } from "@/components/user-card/user-card.types";

// 4. CSS imports last
import "swiper/css";
import "@/styles/custom.css";

export const UserCard = ({ name, email }: UserCardProps) => {
  return <div>...</div>;
};

// ❌ WRONG - Never use relative imports
import { UserCardProps } from "./user-card.types"; // DON'T DO THIS
import { UserCard } from "../user-card"; // DON'T DO THIS

// ❌ WRONG - Incorrect import order
import "@/styles/custom.css"; // CSS should be last
import { useState } from "react"; // Third-party should be first
```

## Icon Usage Rules

**CRITICAL: Never use inline SVG in view.tsx files**

1. **Use Lucide React icons** for all standard icons (check lucide.dev first)
2. **Create custom icon components** if no suitable Lucide icon exists
3. **Custom icons** should be in separate component files, never inline

**Example:**

```typescript
// ✅ CORRECT - Using Lucide icons
import { Apple, Play } from "lucide-react";

export const DownloadButtons = () => {
  return (
    <div>
      <Apple className="w-6 h-6" />
      <Play className="w-6 h-6" />
    </div>
  );
};

// ✅ CORRECT - Custom icon component
// src/components/icons/app-store-icon/app-store-icon.view.tsx
export const AppStoreIcon = ({ className }: { className?: string }) => {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M17.05 20.28..." />
    </svg>
  );
};

// src/components/my-component/my-component.view.tsx
import { AppStoreIcon } from "@/components/icons/app-store-icon";

// ❌ WRONG - Inline SVG in view.tsx
export const MyComponent = () => {
  return (
    <svg viewBox="0 0 24 24">
      <path d="..." />
    </svg>
  );
};
```

## CRITICAL: Always Follow This Structure

When creating ANY new component, hook, provider, or utility:

1. Create the appropriate folder structure
2. Separate concerns (view, types, exports)
3. Use kebab-case naming for folders and files
4. Use arrow functions with named exports
5. Keep comments minimal
6. Never create unnecessary .md files
7. ALWAYS use `@/` import alias for ALL local imports - NO relative imports
8. ALWAYS order imports: Third-party → Local modules → Types → CSS
9. ALWAYS use Lucide icons or custom icon components - NEVER inline SVG
