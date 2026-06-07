# AccountsView

## What this component does
- Renders the Accounts screen.
- Groups accounts by main categories: Assets, Liabilities, Equity, Income, Expense.
- Shows main accounts and nested sub-accounts.
- Provides a floating action button to create new accounts.
- Opens a dialog for creating main or sub-accounts.

## Imports used by this component
- React hooks: `useState`, `useMemo`
- MUI UI primitives: `Box`, `Paper`, `Typography`, `Chip`, `Divider`, `Fab`, `Dialog`, `TextField`, `MenuItem`, `Button`
- Icon: `AddIcon`

## Component imports inside this component
- None (it is self-contained).

## Where this component is imported
- `AppContentSection.tsx`

## Which UI area it belongs to
- Bottom nav: Accounts tab content area.
- Screen-level content (full panel) + local floating create account button.
