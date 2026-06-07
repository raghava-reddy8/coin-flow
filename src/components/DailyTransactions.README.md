# DailyTransactions

## What this component does
- Renders one day group of transactions.
- Shows date header with:
  - Day number
  - Weekday short name
  - Full date
  - Daily income total
  - Daily expense total
- Renders each transaction row via `TransactionLine`.

## Imports used by this component
- MUI: `Box`, `Paper`, `Typography`
- Local type: `TransactionLineData`

## Component imports inside this component
- `TransactionLine`

## Where this component is imported
- `TransactionsDailyView.tsx`

## Which UI area it belongs to
- Transactions daily feed body (one card per day).
