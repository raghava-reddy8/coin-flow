import { useState } from 'react'
import Box from '@mui/material/Box'
import Container from '@mui/material/Container'
import TransactionForm from './components/TransactionForm'
import AppContentSection from './components/AppContentSection'
import BottomNavBar, { type NavOption } from './components/BottomNavBar'
import CreateTransactionFab from './components/CreateTransactionFab'
import MainAppBar from './components/MainAppBar'
import TimeframeTabs, { type TimeframeOption } from './components/TimeframeTabs'
import './App.css'

type AppPage = 'dashboard' | 'transaction'

function App() {
  const now = new Date()
  const [timeframe, setTimeframe] = useState<TimeframeOption>('daily')
  const [navValue, setNavValue] = useState<NavOption>('transactions')
  const [activePage, setActivePage] = useState<AppPage>('dashboard')
  const [selectedMonth, setSelectedMonth] = useState(now.getMonth())
  const [selectedYear, setSelectedYear] = useState(now.getFullYear())

  const isTransactionPage = activePage === 'transaction'

  const handleSwipeView = (direction: 'prev' | 'next') => {
    const viewOrder: TimeframeOption[] = ['daily', 'calendar', 'weekly', 'monthly', 'total']
    const currentIndex = viewOrder.indexOf(timeframe)
    if (currentIndex === -1) {
      return
    }

    if (direction === 'next' && currentIndex < viewOrder.length - 1) {
      setTimeframe(viewOrder[currentIndex + 1])
      return
    }

    if (direction === 'prev' && currentIndex > 0) {
      setTimeframe(viewOrder[currentIndex - 1])
    }
  }

  return (
    <Box sx={{ height: '100dvh', minHeight: '100vh', bgcolor: 'background.default', display: 'flex', flexDirection: 'column' }}>
      <MainAppBar
        title={isTransactionPage ? 'New Transaction' : 'Coin Flow'}
        onBack={isTransactionPage ? () => setActivePage('dashboard') : undefined}
        view={isTransactionPage ? undefined : timeframe}
        month={selectedMonth}
        year={selectedYear}
        onMonthChange={setSelectedMonth}
        onYearChange={setSelectedYear}
      />

      {!isTransactionPage ? <TimeframeTabs value={timeframe} onChange={setTimeframe} /> : null}

      {isTransactionPage ? (
        <Container disableGutters maxWidth="sm">
          <TransactionForm
            onCancel={() => setActivePage('dashboard')}
            onSaved={() => setActivePage('dashboard')}
          />
        </Container>
      ) : (
        <Box sx={{ flex: 1, minHeight: 0, width: '100%' }}>
          <AppContentSection
            navValue={navValue}
            view={timeframe}
            month={selectedMonth}
            year={selectedYear}
            onSwipeView={handleSwipeView}
          />
        </Box>
      )}

      {!isTransactionPage && navValue === 'transactions' ? (
        <CreateTransactionFab onClick={() => setActivePage('transaction')} />
      ) : null}
      {!isTransactionPage ? <BottomNavBar value={navValue} onChange={setNavValue} /> : null}
    </Box>
  )
}

export default App
