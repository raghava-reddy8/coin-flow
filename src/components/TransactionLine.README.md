# TransactionLine

## What this component does
- Renders one transaction row.
- Displays:
  - Category with icon
  - Short note
  - Account flow (from -> to)
  - Amount aligned right
- Applies global semantic colors:
  - Income amount: info color
  - Expense amount: error color

## Imports used by this component
- MUI: `Box`, `Typography`, `Divider`
- MUI icons for category mapping: salary, groceries, food, transport, rent, investment, health, entertainment, fallback money icon

## Component imports inside this component
- None.

## Where this component is imported
- `DailyTransactions.tsx`

## Which UI area it belongs to
- Transaction list row UI within daily section cards.
