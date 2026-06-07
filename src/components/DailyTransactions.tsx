import { Box, Paper, Typography } from '@mui/material'
import TransactionLine, { type TransactionLineData } from './TransactionLine'

export interface DailyTransactionsData {
    id: string
    date: string
    transactions: TransactionLineData[]
}

interface DailyTransactionsProps {
    section: DailyTransactionsData
}

function DailyTransactions({ section }: DailyTransactionsProps) {
    const dateObj = new Date(section.date)
    const dayShort = dateObj.toLocaleDateString(undefined, { weekday: 'short' })
    const dayNumber = dateObj.toLocaleDateString(undefined, { day: '2-digit' })
    const fullDate = dateObj.toLocaleDateString(undefined, {
        month: 'short',
        day: '2-digit',
        year: 'numeric',
    })

    const incomeTotal = section.transactions
        .filter((tx) => tx.kind === 'income')
        .reduce((sum, tx) => sum + tx.amount, 0)

    const expenseTotal = section.transactions
        .filter((tx) => tx.kind === 'expense')
        .reduce((sum, tx) => sum + tx.amount, 0)

    return (
        <Paper sx={{ p: 2 }}>
            <Box sx={{ display: 'flex', gap: 2, alignItems: 'center', mb: 1.25 }}>
                <Box sx={{ minWidth: 56 }}>
                    <Typography variant="h6" sx={{ lineHeight: 1.1 }}>
                        {dayNumber}
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                        {dayShort}
                    </Typography>
                </Box>

                <Box sx={{ flex: 1, minWidth: 0 }}>
                    <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>
                        {fullDate}
                    </Typography>
                    <Box sx={{ display: 'flex', gap: 2 }}>
                        <Typography variant="caption" sx={{ color: 'info.main', fontWeight: 600 }}>
                            Income: ₹{incomeTotal.toFixed(2)}
                        </Typography>
                        <Typography variant="caption" sx={{ color: 'error.main', fontWeight: 600 }}>
                            Expense: ₹{expenseTotal.toFixed(2)}
                        </Typography>
                    </Box>
                </Box>
            </Box>

            <Box>
                {section.transactions.map((item) => (
                    <TransactionLine key={item.id} item={item} />
                ))}
            </Box>
        </Paper>
    )
}

export default DailyTransactions
