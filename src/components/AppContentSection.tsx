import { Box, Card, CardContent, Stack, Typography } from '@mui/material'
import type { NavOption } from './BottomNavBar'
import type { TimeframeOption } from './TimeframeTabs'
import AccountsView from './AccountsView'
import TransactionsDailyView from './TransactionsDailyView'

interface AppContentSectionProps {
    navValue: NavOption
    view: TimeframeOption
    month: number
    year: number
    onSwipeView: (direction: 'prev' | 'next') => void
}

const sectionText: Record<NavOption, { title: string; body: string }> = {
    transactions: {
        title: 'Transactions',
        body: 'This section will show transaction lists, filters, and daily posting views.',
    },
    charts: {
        title: 'Charts',
        body: 'This section will hold financial charts and analytics for the selected time frame.',
    },
    accounts: {
        title: 'Accounts',
        body: 'This section will manage the chart of accounts, balances, and account details.',
    },
    more: {
        title: 'More',
        body: 'This section will contain settings, export tools, and other app actions.',
    },
}

function AppContentSection({ navValue, view, month, year, onSwipeView }: AppContentSectionProps) {
    const section = sectionText[navValue]
    const isTransactionsDailyView = navValue === 'transactions' && (view === 'daily' || view === 'calendar')
    const isAccountsView = navValue === 'accounts'

    const handleTouchStart = (event: React.TouchEvent<HTMLDivElement>) => {
        const touchStartX = event.changedTouches[0]?.clientX
        if (touchStartX === undefined) {
            return
        }
        event.currentTarget.dataset.touchStartX = String(touchStartX)
    }

    const handleTouchEnd = (event: React.TouchEvent<HTMLDivElement>) => {
        const touchStartX = Number(event.currentTarget.dataset.touchStartX)
        const touchEndX = event.changedTouches[0]?.clientX
        if (!Number.isFinite(touchStartX) || touchEndX === undefined) {
            return
        }

        const deltaX = touchEndX - touchStartX
        if (Math.abs(deltaX) < 40) {
            return
        }

        if (deltaX < 0) {
            onSwipeView('next')
            return
        }

        onSwipeView('prev')
    }

    return (
        <Box
            sx={{ width: '100%', height: '100%', boxSizing: 'border-box' }}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
        >
            {isTransactionsDailyView ? (
                <TransactionsDailyView month={month} year={year} />
            ) : isAccountsView ? (
                <AccountsView />
            ) : (
                <Stack spacing={2} sx={{ height: '100%', p: 2, pb: 14 }}>
                    <Card sx={{ flex: 1 }}>
                        <CardContent>
                            <Typography variant="h5" gutterBottom>
                                {section.title} - {view.charAt(0).toUpperCase() + view.slice(1)} View
                            </Typography>
                            <Typography color="text.secondary">{section.body}</Typography>
                        </CardContent>
                    </Card>
                </Stack>
            )}
        </Box>
    )
}

export default AppContentSection
