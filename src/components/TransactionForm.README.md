# TransactionForm

## What this component does
- Renders the transaction recording form.
- Loads accounts from Dexie via accounting service.
- Supports main and sub-account selection for debit and credit sides.
- Captures:
  - Date
  - Short title (max 50 chars)
  - Amount
  - Debit main/sub account
  - Credit main/sub account
- Saves journal entry to DB via `postJournalEntry`.
- Supports cancel/save callbacks for parent navigation.

## Imports used by this component
- React hooks: `useState`, `useEffect`
- MUI: `Box`, `Paper`, `TextField`, `MenuItem`, `ListSubheader`, `Button`, `Stack`, `Alert`, `Typography`, `InputAdornment`
- Accounting service functions: `initializeAccountingDb`, `listAccounts`, `postJournalEntry`
- Type: `Account`

## Component imports inside this component
- None.

## Where this component is imported
- `App.tsx`

## Which UI area it belongs to
- Transaction creation screen/page.
