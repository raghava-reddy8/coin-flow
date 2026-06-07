import { useEffect, useMemo, useState } from 'react'
import { Box, Stack } from '@mui/material'
import DailyTransactions, { type DailyTransactionsData } from './DailyTransactions'
import type { TransactionLineData } from './TransactionLine'
import { db } from '../db/db'

const expenseCategories = [
    { category: 'Groceries', note: 'Weekly supermarket run', from: 'Bank', to: 'General Expense' },
    { category: 'Food', note: 'Lunch and snacks', from: 'Cash', to: 'General Expense' },
    { category: 'Transport', note: 'Cab and metro', from: 'Bank', to: 'General Expense' },
    { category: 'Rent', note: 'House rent payment', from: 'Bank', to: 'General Expense' },
    { category: 'Health', note: 'Medicine and clinic bill', from: 'Bank', to: 'General Expense' },
    { category: 'Entertainment', note: 'Movie and streaming', from: 'Cash', to: 'General Expense' },
]

const incomeCategories = [
    { category: 'Salary', note: 'Monthly salary credit', from: 'Salary', to: 'Bank' },
    { category: 'Investment', note: 'Mutual fund payout', from: 'Investment', to: 'Bank' },
]

function createDummyDailySections(): DailyTransactionsData[] {
    const rows: DailyTransactionsData[] = []
    const today = new Date(new Date().toDateString())
    const sixMonthsBack = new Date(today)
    sixMonthsBack.setMonth(today.getMonth() - 6)

    let dayIndex = 0
    for (let date = new Date(sixMonthsBack); date <= today; date.setDate(date.getDate() + 1)) {
        const dailyTransactions: TransactionLineData[] = []

        const primaryExpense = expenseCategories[dayIndex % expenseCategories.length]
        dailyTransactions.push({
            id: `ex-main-${dayIndex}`,
            category: primaryExpense.category,
            note: primaryExpense.note,
            fromAccount: primaryExpense.from,
            toAccount: primaryExpense.to,
            amount: 220 + (dayIndex % 10) * 85,
            kind: 'expense',
        })

        const secondaryExpense = expenseCategories[(dayIndex + 2) % expenseCategories.length]
        dailyTransactions.push({
            id: `ex-sub-${dayIndex}`,
            category: secondaryExpense.category,
            note: `Daily ${secondaryExpense.category.toLowerCase()} spending`,
            fromAccount: secondaryExpense.from,
            toAccount: secondaryExpense.to,
            amount: 120 + (dayIndex % 5) * 45,
            kind: 'expense',
        })

        if (dayIndex % 5 === 0) {
            const sideIncome = incomeCategories[dayIndex % incomeCategories.length]
            dailyTransactions.unshift({
                id: `in-side-${dayIndex}`,
                category: sideIncome.category,
                note: sideIncome.note,
                fromAccount: sideIncome.from,
                toAccount: sideIncome.to,
                amount: 1800 + (dayIndex % 6) * 350,
                kind: 'income',
            })
        }

        if (date.getDate() === 1) {
            dailyTransactions.unshift({
                id: `in-salary-${dayIndex}`,
                category: 'Salary',
                note: 'Monthly salary posted',
                fromAccount: 'Salary',
                toAccount: 'Bank',
                amount: 35000,
                kind: 'income',
            })
        }

        rows.push({
            id: `day-${dayIndex}`,
            date: new Date(date).toISOString(),
            transactions: dailyTransactions,
        })
        dayIndex += 1
    }

    rows.sort((a, b) => (a.date < b.date ? 1 : -1))
    return rows
}

const dummyDailySections = createDummyDailySections()

interface TransactionsDailyViewProps {
    month: number
    year: number
}

function TransactionsDailyView({ month, year }: TransactionsDailyViewProps) {
    const [liveSections, setLiveSections] = useState<DailyTransactionsData[]>([])

    useEffect(() => {
        const loadLiveSections = async () => {
            const [accounts, entries, lines] = await Promise.all([
                db.accounts.toArray(),
                db.journalEntries.toArray(),
                db.journalLines.toArray(),
            ])

            const accountById = new Map(accounts.map((account) => [account.id, account]))
            const linesByEntryId = new Map<string, typeof lines>()

            for (const line of lines) {
                const existing = linesByEntryId.get(line.entryId) ?? []
                existing.push(line)
                linesByEntryId.set(line.entryId, existing)
            }

            const sectionByDate = new Map<string, DailyTransactionsData>()

            for (const entry of entries) {
                const entryLines = linesByEntryId.get(entry.id) ?? []
                const debitLine = entryLines.find((line) => line.side === 'debit')
                const creditLine = entryLines.find((line) => line.side === 'credit')

                if (!debitLine || !creditLine) {
                    continue
                }

                const debitAccount = accountById.get(debitLine.accountId)
                const creditAccount = accountById.get(creditLine.accountId)
                if (!debitAccount || !creditAccount) {
                    continue
                }

                const kind: TransactionLineData['kind'] =
                    creditAccount.type === 'income' ? 'income' : 'expense'

                const txLine: TransactionLineData = {
                    id: `db-${entry.id}`,
                    category: kind === 'income' ? creditAccount.name : debitAccount.name,
                    note: entry.description,
                    fromAccount: creditAccount.name,
                    toAccount: debitAccount.name,
                    amount: debitLine.amount,
                    kind,
                }

                const dayKey = entry.date
                const existingSection = sectionByDate.get(dayKey)
                if (existingSection) {
                    existingSection.transactions.push(txLine)
                } else {
                    sectionByDate.set(dayKey, {
                        id: `db-day-${dayKey}`,
                        date: new Date(dayKey).toISOString(),
                        transactions: [txLine],
                    })
                }
            }

            const sortedSections = [...sectionByDate.values()].sort((a, b) =>
                a.date < b.date ? 1 : -1,
            )

            setLiveSections(sortedSections)
        }

        void loadLiveSections()
    }, [])

    const filteredDummySections = dummyDailySections.filter((section) => {
        const d = new Date(section.date)
        return d.getMonth() === month && d.getFullYear() === year
    })

    const filteredLiveSections = useMemo(
        () =>
            liveSections.filter((section) => {
                const d = new Date(section.date)
                return d.getMonth() === month && d.getFullYear() === year
            }),
        [liveSections, month, year],
    )

    const mergedSections = useMemo(
        () => [...filteredLiveSections, ...filteredDummySections].sort((a, b) => (a.date < b.date ? 1 : -1)),
        [filteredLiveSections, filteredDummySections],
    )

    return (
        <Box sx={{ height: '100%', overflowY: 'auto' }}>
            <Stack spacing={1.5} sx={{ p: 2, pb: 14 }}>
                {mergedSections.map((section) => (
                    <DailyTransactions key={section.id} section={section} />
                ))}
            </Stack>
        </Box>
    )
}

export default TransactionsDailyView
