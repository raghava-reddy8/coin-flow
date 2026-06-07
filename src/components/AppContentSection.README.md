# AppContentSection

## What this component does
- Acts as the main content switcher for dashboard views.
- Receives selected bottom-nav section and selected timeframe view.
- Renders:
  - `TransactionsDailyView` for Transactions + Daily/Calendar views
  - `AccountsView` for Accounts tab
  - Placeholder cards for other combinations
- Handles swipe gestures on the content area to switch timeframe view.

## Imports used by this component
- MUI: `Box`, `Stack`, `Card`, `CardContent`, `Typography`
- Types: `NavOption`, `TimeframeOption`

## Component imports inside this component
- `AccountsView`
- `TransactionsDailyView`

## Where this component is imported
- `App.tsx`

## Which UI area it belongs to
- Middle body content area between top bars and bottom navigation.
