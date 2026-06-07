# TransactionsDailyView

## What this component does
- Builds the Transactions daily feed content.
- Generates 6-month dummy daily data.
- Loads live transactions from Dexie journal tables.
- Maps DB records to UI transaction lines.
- Filters both dummy and live data by selected month/year.
- Merges live + dummy sections and renders newest first.

## Imports used by this component
- React hooks: `useState`, `useEffect`, `useMemo`
- MUI: `Box`, `Stack`
- Dexie instance: `db`
- Local types: `DailyTransactionsData`, `TransactionLineData`

## Component imports inside this component
- `DailyTransactions`

## Where this component is imported
- `AppContentSection.tsx`

## Which UI area it belongs to
- Transactions tab daily/calendar feed area (scrollable section list).
