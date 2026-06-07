# Used MUI Components Guide

This guide explains the Material UI components used in this project, the options passed to them, why each component was chosen, and how the global theme works.

The goal is practical learning: after reading this, you should understand what each component is doing in this app and how to apply the same patterns in your own code.

---

## 1. How MUI is wired in this app

MUI is enabled globally in [src/main.tsx](src/main.tsx):

- `ThemeProvider` wraps the app so all MUI components can read theme values.
- `CssBaseline` applies consistent base styles and browser resets.
- `theme` from [src/theme.ts](src/theme.ts) is the centralized design source.

### Why this matters

Without `ThemeProvider`, you would repeat colors/styles in each component. With it, color and style changes happen in one place.

---

## 2. Theme Explanation (theme.ts)

Theme file: [src/theme.ts](src/theme.ts)

### 2.1 `createTheme(...)`

`createTheme` builds a single theme object consumed by all MUI components.

### 2.2 `palette`

- `mode: 'dark'`
  - Tells MUI to use dark defaults and contrast logic.
- `primary`
  - Main accent color (used by AppBar accents, tabs, selected nav, FAB, etc.).
- `info`
  - Used for positive actions like Save and income amount coloring.
- `error`
  - Used for destructive/cancel actions and expense coloring.
- `background.default`
  - Page background color.
- `background.paper`
  - Surface color for cards/papers/dialog bodies.
- `text.primary` / `text.secondary`
  - Main and muted text colors.
- `divider`
  - Border/separator color.

### 2.3 `shape`

- `borderRadius: 12`
  - Global rounded look for many MUI surfaces/components.

### 2.4 `components.styleOverrides`

This is where you globally customize specific MUI components.

- `MuiCssBaseline.styleOverrides`
  - Forces dark background at `html`, `body`, and `#root`.
- `MuiAppBar.styleOverrides.root`
  - Makes app bar black and adds yellow border line.
- `MuiPaper.styleOverrides.root`
  - Removes default gradient and adds subtle border.
- `MuiTabs.styleOverrides.indicator`
  - Yellow tab underline for active tab.
- `MuiTab.styleOverrides.root`
  - Dim inactive tab text, yellow active tab text.
- `MuiBottomNavigation.styleOverrides.root`
  - Fixed nav background and top border.
- `MuiBottomNavigationAction.styleOverrides.root`
  - Inactive and selected color behavior.
- `MuiFab.styleOverrides.root`
  - Adds branded glow/shadow.
- `MuiSelect.styleOverrides.select`
  - Ellipsis behavior for long selected values.
- `MuiMenuItem.styleOverrides.root`
  - Ellipsis behavior for menu options.

### Why theme overrides are better than local styles

- Centralized: one change updates whole app.
- Consistent UI language.
- Less repeated `sx` everywhere.

---

## 3. Component-by-Component Guide

## 3.1 Layout and shell components

### `Box`
Used heavily in most files.

Nature:
- Generic layout container with MUI system props.

Why chosen:
- Faster and cleaner than writing custom CSS classes for every small layout wrapper.

Common options used:
- `sx={{ ... }}`: inline theme-aware style object.
- `display: 'flex'`, `flexDirection`, `gap`, `alignItems`, `justifyContent` for layout.
- `height`, `minHeight`, `overflowY` for viewport sections.
- `p`, `pb`, `pl`, etc. for spacing shorthand.

Example usage areas:
- Root app shell, swipe area, list wrappers, rows, headers.

---

### `Container`
Used in [src/App.tsx](src/App.tsx).

Nature:
- Responsive width wrapper.

Why chosen:
- Keeps specific screens constrained (`maxWidth='sm'`) while allowing other screens full width.

Options used:
- `disableGutters`: removes default horizontal padding.
- `maxWidth='sm'`: keeps transaction form readable.

---

### `AppBar` + `Toolbar`
Used in [src/components/MainAppBar.tsx](src/components/MainAppBar.tsx).

Nature:
- Standard top application navigation/header.

Why chosen:
- Native MUI pattern for top-level app navigation.

Options used:
- `position='sticky'`: stays visible while scrolling.
- `color='primary'`: reads theme primary style.
- `elevation={0}`: removes shadow for flatter look.

`Toolbar` provides internal spacing/height structure.

---

### `Typography`
Used across almost all components.

Nature:
- Semantic text component with typographic scale.

Why chosen:
- Consistent text sizes/weights with theme.

Options used:
- `variant='h6' | 'h5' | 'subtitle1' | 'body1' | 'body2' | 'caption' | 'overline'`
- `color='text.secondary'`
- `gutterBottom` for bottom margin.
- `noWrap` for truncation in constrained rows.

---

### `IconButton`
Used in app bar.

Nature:
- Button optimized for icon-only actions.

Why chosen:
- Better accessibility and hit area for nav icons.

Options used:
- `size='large'`
- `edge='start'`
- `color='inherit'`
- `aria-label='menu'` / `aria-label='go back'`

---

## 3.2 Navigation components

### `Tabs` + `Tab`
Used in [src/components/TimeframeTabs.tsx](src/components/TimeframeTabs.tsx).

Nature:
- Horizontal segmented view switching.

Why chosen:
- Perfect for Daily/Calendar/Weekly/Monthly/Total mode switching.

Options used:
- `value`: selected tab index.
- `onChange`: updates active view state.
- `variant='scrollable'`: allows many tabs on small screens.
- `scrollButtons='auto'`, `allowScrollButtonsMobile`: better mobile UX.

---

### `BottomNavigation` + `BottomNavigationAction`
Used in [src/components/BottomNavBar.tsx](src/components/BottomNavBar.tsx).

Nature:
- Mobile-first bottom nav for primary sections.

Why chosen:
- Classic pattern for top-level app sections (Transactions, Charts, Accounts, More).

Options used:
- `value` + `onChange` controlled selection.
- Actions with `label`, `value`, `icon`.

Wrapped in `Paper` to give elevation and fixed bottom surface.

---

### `Select` + `MenuItem`
Used in app bar filter and forms.

Nature:
- Dropdown selector.

Why chosen:
- Efficient for constrained option sets (month/year/category/parent account).

Options used:
- `value`, `onChange`: controlled state.
- `size='small'` in app bar for compact filters.
- `select` mode on `TextField` in forms.
- `MenuItem value=...`: selectable options.

Theme support:
- Global ellipsis and overflow handling for long values.

---

## 3.3 Surface and grouping components

### `Paper`
Used for section cards, nav wrapper, form container.

Nature:
- Elevated/outlined surface.

Why chosen:
- Visual grouping of content blocks.

Options used:
- `sx={{ p: 2 }}` and spacing.
- `elevation={8}` in bottom nav wrapper.

Theme override provides consistent border and flat background image.

---

### `Card` + `CardContent`
Used in fallback content area.

Nature:
- Structured content block component.

Why chosen:
- Semantic container for section summaries/placeholders.

Options used:
- `Card sx={{ flex: 1 }}` to fill available section height.

---

### `Divider`
Used in account and transaction rows.

Nature:
- Thin separator line.

Why chosen:
- Clean visual separation between list rows.

---

### `Chip`
Used in Accounts view labels (`Main`, `Sub`, count chips).

Nature:
- Compact status/metadata badge.

Why chosen:
- Great for tiny contextual labels.

Options used:
- `size='small'`
- `variant='outlined'`
- `color='primary'`

---

## 3.4 Form and action components

### `TextField`
Most used input component in this app.

Nature:
- High-level form control that wraps label/input/select behavior.

Why chosen:
- Fastest way to build complete forms with validation-friendly UX.

Options used in this project:
- Standard input fields:
  - `label`, `name`, `value`, `onChange`, `fullWidth`
- Date input:
  - `type='date'`
- Numeric input:
  - `type='number'`
  - `slotProps.htmlInput.step='any'`
  - `slotProps.htmlInput.min='0'`
- Select mode:
  - `select` prop with nested `MenuItem`s
- Input adornments:
  - `slotProps.input.startAdornment` for rupee symbol
- Character limit:
  - `slotProps.htmlInput.maxLength=50`
  - helper text counter (`current/50`)

Why `slotProps` is important:
- It gives access to internal input slots without custom wrappers.

---

### `InputAdornment`
Used with amount field.

Nature:
- Prefix/suffix content inside an input.

Why chosen:
- Currency symbol displayed in-field improves clarity and reduces input mistakes.

Option used:
- `position='start'`

---

### `ListSubheader`
Used in select menus in transaction form.

Nature:
- Header row inside dropdown option list.

Why chosen:
- Adds structure in long account lists (e.g., “Main Accounts”).

---

### `Button`
Used for Save/Cancel/Create actions.

Nature:
- Standard action trigger.

Why chosen:
- Clear CTA patterns and keyboard accessibility.

Options used:
- `variant='contained'` for strong CTA buttons.
- `color='info'` for Save/Create.
- `color='error'` for Cancel.
- `type='submit'` for form submission.
- `type='button'` for non-submit actions.
- `fullWidth` for balanced mobile buttons.

---

### `Fab`
Used in transaction creation and accounts creation flows.

Nature:
- Floating Action Button.

Why chosen:
- Primary quick action in mobile-like UI.

Options used:
- `color='primary'`
- `aria-label='add transaction'` / `aria-label='create account'`
- Fixed position via `sx` (`right`, `bottom`, `zIndex`)

---

### `Dialog`, `DialogTitle`, `DialogContent`, `DialogActions`
Used in Accounts view create-account flow.

Nature:
- Modal overlay for focused interactions.

Why chosen:
- Keeps account creation context local to accounts screen without route change.

Options used:
- `open`, `onClose` controlled visibility.
- `fullWidth`, `maxWidth='xs'` for predictable mobile width.

---

### `Alert`
Used in transaction form.

Nature:
- Inline status message box.

Why chosen:
- Clear feedback for success and error states.

Options used:
- `severity='success' | 'error'`

---

### `Stack`
Used for vertical/horizontal spacing in several components.

Nature:
- Layout helper with consistent spacing between children.

Why chosen:
- Cleaner than adding margins to each child manually.

Options used:
- `spacing={...}`
- `direction='row'` where needed

---

## 3.5 Data display components in transactions

### `TransactionsDailyView`
- Uses MUI `Box` + `Stack` for scrollable feed layout.
- Merges dummy + DB data and renders grouped daily blocks.

### `DailyTransactions`
- Uses `Paper` for each date group card.
- Uses `Typography` for date and totals.
- Uses color tokens `info.main` and `error.main` for totals.

### `TransactionLine`
- Uses icon + text + amount row with `Box` and `Typography`.
- Uses semantic theme colors based on transaction type.

---

## 3.6 Specialized reusable component

### `NumberSpinner`
File: [src/components/NumberSpinner.tsx](src/components/NumberSpinner.tsx)

Nature:
- Custom numeric stepper built with Base UI NumberField + MUI wrappers.

Why chosen:
- Provides richer spinner interaction than browser default.

Key internals used:
- MUI wrappers: `FormControl`, `FormLabel`, `OutlinedInput`, `Button`
- Icons: increment/decrement + scrub cursor icon
- Base UI slots: root, input, increment, decrement, scrub area

Note:
- Currently not active in main app flow, but useful as a reusable advanced numeric input.

---

## 4. Why these components were chosen overall

- Strong mobile-first navigation patterns (`AppBar`, `BottomNavigation`, `Fab`).
- Fast form delivery (`TextField`, `Select`, `MenuItem`, `Alert`).
- Structured financial list rendering (`Paper`, `Typography`, `Divider`, `Chip`).
- Centralized design consistency via theme overrides.

---

## 5. Quick learning tips for this codebase

1. Prefer theme color tokens (`primary.main`, `info.main`, `error.main`) instead of hardcoding colors in component `sx`.
2. Use `TextField` + `select` first, and only move to low-level inputs when UX requires custom behavior.
3. Use `Stack`/`Box` for layout; avoid custom CSS classes unless reuse is needed.
4. Add global component behavior in [src/theme.ts](src/theme.ts) when many screens need the same style.
5. Keep forms controlled (`value` + `onChange`) for reliable validation and persistence.

---

## 6. Next improvement ideas (optional)

1. Add TypeScript declaration merging for custom palette aliases if future brand colors grow.
2. Move repeated row/section style objects into shared constants for maintainability.
3. Introduce MUI `useMediaQuery` for responsive behavior differences between desktop and mobile.
4. Add component-level tests for form and filter behavior.
