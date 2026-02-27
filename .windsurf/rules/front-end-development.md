---
trigger: always_on
---

---
description: This rule explains React component patterns, hooks usage, and best practices.
globs: **/*.jsx,**/*.tsx, **/*.js
alwaysApply: true
---

# React rules

- Use functional components with hooks instead of class components
- Use custom hooks for reusable logic
- Use the Context API for state management when needed
- Use proper prop validation with PropTypes
- Use React.memo for performance optimization when necessary
- Use fragments to avoid unnecessary DOM elements
- Use proper list rendering with keys
- Prefer composition over inheritance
- Use useReducer for complex state managament over useState.
- Reducer functions should be a seperate file in the reducer folder and imported to the component that is utilizing the code.  File name should look something like auth.reducer.js
- Constants should be created in the constants file specific to the code being used in the constants folder.  The file name should be a representation of the type of constants.  Ex.  auth.constants.js
- Helper functions should be a seperate file in the helpers folder and imported to the component that is utilizing the code.  File name should look something like auth.helper.js.  This allows for the re-use of functions down the road.
- Context files should be created in the `src/context/` folder. File name should look like `FeatureName.context.jsx` or `FeatureNameContext.jsx`
- Providers should be created in the `src/providers/` folder. File name should look like `FeatureNameProvider.jsx`
- Custom hooks should be created in the `src/hooks/` folder. File name should look like `useFeatureName.js`
- API functions should be stored in the `src/services/` folder. File name should look like `featureName.api.js`
- Components should be organized in the `src/components/` folder or feature-specific folders like `src/featureName/components/` 
  

- The front-end project for tenants is located in the as-sentry-client folder.
- We prefer the use of Context Component structure to pass data deeply within components. Here is some documentation: https://react.dev/learn/passing-data-deeply-with-context
- Our front-end architecture utilizes a foldered architecture for each container, component, hooks, context, helpers, utility files etc.. 
- All API functions should be stored in the api.js file.
- If state becomes complicated we should use useReducer instead of useState
- All non-theme or token specific styling that is applied in the style prop of a component should be done via scss.  The scss and the files for the project are located in the assets directory and imported via the global scss file app.scss
- **All SCSS files MUST be imported through `src/assets/scss/app.scss`** using `@use` statements. NEVER import SCSS files directly in React components (e.g., `import '@/assets/scss/...'`). Each SCSS file that needs variables should use `@use '../../variables';` at the top.
-  API Calls are always done using async/await methods
- Always use DRY coding principles.
- Create constants files when necessary for maintainin language and consistency of strings etc.
- When adding new packages (npm/yarn for frontend, composer for backend), always use the latest stable version. Do not use pre-release or beta versions unless specifically required for a feature.
- Always use components from Ant Design (our design library) first before creating custom components from scratch. Check existing components in the codebase before building new ones. Only create custom components when Ant Design doesn't provide the needed functionality.

## Tag Styling Guidelines

- **ALWAYS use `ls-tag` class for all Tag components** - Never use inline `color` prop on Tags
- Use appropriate modifier classes for different tag states:
  - `ls-tag ls-tag--current` for success/active states (green)
  - `ls-tag ls-tag--warning` for warning states (yellow)
  - `ls-tag ls-tag--cancelled` or `ls-tag ls-tag--danger` for error/danger states (red)
  - `ls-tag ls-tag--info` for informational states (blue)
  - `ls-tag ls-tag--timeline` for primary/time-related states (primary blue)
  - `ls-tag` for default/neutral states (gray)
- For custom colors, use CSS custom properties: `className="ls-tag" style={{ '--ls-tag-bg': '#custom-color' }}`
- Tags should have consistent styling across the entire application

## Design & Styling Guidelines

### Creative Design Within Ant Design
- Use Ant Design's theme tokens and CSS variables for distinctive color palettes and visual identity
- Apply creative layouts using Ant Design components (asymmetry, overlap, diagonal flow, generous negative space)
- Implement micro-interactions and hover states within Ant Design's capabilities
- Use Ant Design's motion library for animations and staggered reveals
- Create atmospheric effects through Ant Design's theming system (gradients, shadows, decorative borders)

### Typography & Visual Hierarchy
- Customize Ant Design's typography tokens for unique font pairings within the design system
- Use font weights, sizes, and spacing creatively to establish visual hierarchy
- Combine Ant Design's text components with custom spacing for editorial layouts

### Theme Customization
- Define distinctive color schemes using Ant Design's Design Tokens
- Create cohesive aesthetics with dominant colors and sharp accents
- Apply custom patterns and textures through Ant Design's theme customization
- Vary between light and dark themes using Ant Design's theme algorithm

## Frontend Design & Aesthetic Standards

These guidelines are adapted from the [Anthropic frontend-design skill](https://skills.sh/anthropics/skills/frontend-design) and tailored for our Ant Design + SCSS architecture.

### Design Thinking (Before Coding)
Before building a new page, component, or feature, briefly consider:
- **Purpose**: What problem does this interface solve? Who uses it (admin, coach, client)?
- **Tone**: Match the context — admin dashboards should feel professional and efficient; client-facing booking flows should feel welcoming and polished; marketing pages can be bolder.
- **Differentiation**: What makes this view memorable or delightful? Even small touches (a well-placed animation, a thoughtful empty state) elevate the experience.
- **Constraints**: Always work within Ant Design components and our established theme tokens. Creative expression happens through composition, spacing, color usage, and motion — not by bypassing the design system.

### Intentional Design Over Generic Output
- **Avoid "AI slop"**: Do not produce cookie-cutter layouts with predictable patterns. Each view should feel purposefully designed for its specific context.
- **Commit to a direction**: Bold minimalism and refined density both work — the key is intentionality, not intensity. A sparse dashboard and a data-rich table can both be excellent if designed with care.
- **Context-specific character**: A booking confirmation should feel different from an analytics dashboard. Let the content and audience guide the aesthetic choices within our theme system.

### Typography & Visual Hierarchy (Within Ant Design)
- Use our theme's typography tokens (`fontFamily`, `fontSize*`, `fontWeightStrong`) from `src/theme/index.js` for all sizing and weight decisions.
- Establish clear hierarchy through Ant Design's `Typography` components (`Title`, `Text`, `Paragraph`) with intentional weight and size variation.
- Use font weights, letter-spacing, and color contrast creatively to guide the eye — not just size alone.
- Respect our established font stack; do not introduce external fonts without team discussion.

### Color & Theme Usage
- **Work within our palette**: All color choices must come from `src/theme/colors/palette.js` or Ant Design's generated token values. Never introduce ad-hoc hex values.
- **Dominant + accent**: Use our primary/secondary colors with purpose. A dominant color with sharp accents outperforms timid, evenly-distributed palettes.
- **Semantic consistency**: Use `success`, `warning`, `error`, and `info` tokens for their intended purposes. Do not repurpose status colors for decoration.
- **CSS variables**: Leverage `--ant-*` CSS variables in SCSS for theme-aware custom styling.

### Motion & Micro-Interactions
- Use Ant Design's built-in motion tokens (`motionDurationFast`, `motionDurationMid`, `motionDurationSlow`, `motionEaseInOut`) for all animations.
- **High-impact moments**: One well-orchestrated page load with staggered reveals creates more delight than scattered micro-interactions. Focus animation budget on key moments (page entry, state transitions, success confirmations).
- **Hover states that surprise**: Add subtle but thoughtful hover effects on interactive elements — slight lifts, color shifts, or icon animations.
- **SCSS animations**: For custom animations beyond Ant Design's capabilities, define them in SCSS files using our theme's timing tokens. Keep them in the component's corresponding SCSS file.
- **Always respect `prefers-reduced-motion`** — wrap non-essential animations in a reduced-motion media query.

### Spatial Composition & Layout
- Use Ant Design's `Row`/`Col` grid, `Space`, `Flex`, and `Divider` for layout — but use them creatively. Vary column spans, use generous negative space, and break visual monotony.
- **Avoid wall-of-cards syndrome**: Not every section needs a card. Mix card-based layouts with open sections, inline content, and grouped elements.
- **Asymmetry is okay**: Two-column layouts don't need to be 50/50. Use our existing patterns (e.g., 7/17 nav/content splits) as inspiration for purposeful asymmetry.
- **Generous whitespace**: When in doubt, add more space. Cramped layouts feel unfinished.

### Backgrounds & Visual Depth
- Create depth through Ant Design's shadow tokens (`shadows.sm`, `shadows.md`, `shadows.lg` from our theme) rather than heavy borders.
- Use our `gray` scale from `palette.js` for subtle background differentiation between sections.
- For atmospheric effects, use SCSS with our CSS variables — gradient overlays, subtle patterns, or layered transparencies that reference theme colors.
- Avoid solid-color monotony; even subtle background variation between sections improves scannability.

### What NOT to Do
- **Do not bypass Ant Design**: Never build custom components from scratch when Ant Design provides the functionality. Customize through theme tokens and SCSS.
- **Do not introduce external fonts or icon libraries** without team approval (we use Ant Design icons).
- **Do not use inline `color` props on Tags** — use `ls-tag` classes per our Tag Styling Guidelines.
- **Do not hardcode colors** — always reference palette variables or CSS custom properties.
- **Do not over-animate**: Restraint is a design choice. Not every element needs motion.
- **Do not use emojis in the UI** — always use Ant Design icons instead. Emojis render inconsistently across platforms and do not align with our professional design system.

## Professional UI/UX Standards

### Critical Requirements
- **Accessibility**: Minimum 4.5:1 color contrast ratio, visible focus states, descriptive alt text
- **Touch Targets**: Minimum 44x44px for interactive elements
- **Form Labels**: Always use proper label elements with for attributes
- **Error Feedback**: Clear error messages near the problem source
- **Loading States**: Disable buttons during async operations, show loading indicators

### Performance & Responsive
- **Image Optimization**: Use WebP format with srcset and lazy loading
- **Reduced Motion**: Respect prefers-reduced-motion settings
- **Readable Text**: Minimum 16px font size on mobile
- **No Horizontal Scroll**: Ensure content fits viewport width
- **Content Jumping**: Reserve space for async content to prevent layout shift

### Interaction Design
- **Hover States**: Add cursor-pointer to clickable elements
- **Smooth Transitions**: Use 150-300ms for micro-interactions
- **Transform Performance**: Prefer transform/opacity over width/height animations
- **Z-Index Management**: Define scale (10, 20, 30, 50) and stick to it

### Typography & Layout
- **Line Height**: Use 1.5-1.75 for body text
- **Line Length**: Limit to 65-75 characters per line
- **Font Pairing**: Match heading and body font personalities
- **Consistent Spacing**: Use Ant Design's spacing scale systematically

## Table Components

### LeapTable Pattern
When creating tables in the application, always use the `LeapTable` component instead of Ant Design's plain `Table` component. This ensures consistent styling and behavior across the app.

**Required pattern:**
```jsx
import React, { Suspense } from 'react';
import { Skeleton } from 'antd';

const LeapTable = React.lazy(() => import('@/components/Table/LeapTable'));

// In your component:
<Suspense fallback={<Skeleton active rows={8} />}>
  <LeapTable
    dataSource={data}
    columns={columns}
    rowKey="id"
    loading={isLoading}
    pagination={{ pageSize: 10 }}
    selectionEnabled={false} // Set to true if row selection is needed
    locale={{
      emptyText: <Empty description="No data available" />
    }}
  />
</Suspense>
```

### Table Styling Requirements
- Wrap tables in a `Card` component with `className="ls-card-elevated resources-table-card"` for consistent card styling
- Use `ls-tag` class for all Tag components in tables (e.g., `<Tag className="ls-tag">`)
- Use `ls-tag ls-tag--current` for active/success status tags
- Use `ls-tag ls-tag--warning` for pending/warning status tags
- Use `ls-tag ls-tag--cancelled` for cancelled/error status tags
- Display times in 12-hour format (e.g., `dayjs(time, 'HH:mm:ss').format('h:mm A')`)
- Define column configurations in `tableHelper.jsx` when the table is reused across the app