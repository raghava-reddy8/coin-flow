import { db } from './db'
import type { Account, JournalEntry, JournalLine } from './db'

export interface PostJournalEntryInput {
    date: string
    description: string
    amount: number
    debitAccountId: string
    creditAccountId: string
}

const DEFAULT_ACCOUNTS: Omit<Account, 'createdAt'>[] = [
    { id: 'acc-cash', code: '1000', name: 'Cash', type: 'asset' },
    { id: 'acc-petty-cash', code: '1001', name: 'Petty Cash', type: 'asset', parentId: 'acc-cash' },
    { id: 'acc-bank', code: '1010', name: 'Bank', type: 'asset' },
    { id: 'acc-bank-savings', code: '1011', name: 'Bank Savings', type: 'asset', parentId: 'acc-bank' },
    { id: 'acc-salary', code: '4000', name: 'Salary', type: 'income' },
    { id: 'acc-service-income', code: '4010', name: 'Service Income', type: 'income', parentId: 'acc-salary' },
    { id: 'acc-expense', code: '5000', name: 'General Expense', type: 'expense' },
    { id: 'acc-rent-expense', code: '5100', name: 'Rent Expense', type: 'expense', parentId: 'acc-expense' },
    { id: 'acc-food-expense', code: '5200', name: 'Food Expense', type: 'expense', parentId: 'acc-expense' },
    { id: 'acc-payable', code: '2000', name: 'Credit', type: 'liability' },
]

function nowIso(): string {
    return new Date().toISOString()
}

function nextId(prefix: string): string {
    return `${prefix}-${crypto.randomUUID()}`
}

function normalizeAmount(value: number): number {
    return Math.round(value * 100) / 100
}

function buildEntryNo(date: string): string {
    const d = date.replaceAll('-', '')
    const short = crypto.randomUUID().slice(0, 8)
    return `JE-${d}-${short}`
}

export async function initializeAccountingDb(): Promise<void> {
    const existing = await db.accounts.toArray()
    const existingIds = new Set(existing.map((account) => account.id))

    const createdAt = nowIso()
    const missingAccounts = DEFAULT_ACCOUNTS
        .filter((account) => !existingIds.has(account.id))
        .map((account) => ({
            ...account,
            createdAt,
        }))

    if (missingAccounts.length > 0) {
        await db.accounts.bulkAdd(missingAccounts)
    }
}

export async function listAccounts(): Promise<Account[]> {
    return db.accounts.orderBy('code').toArray()
}

export async function postJournalEntry(input: PostJournalEntryInput): Promise<string> {
    if (!input.debitAccountId || !input.creditAccountId) {
        throw new Error('Choose both debit and credit accounts.')
    }
    if (input.debitAccountId === input.creditAccountId) {
        throw new Error('Debit and credit accounts must be different.')
    }

    const amount = normalizeAmount(input.amount)
    if (!Number.isFinite(amount) || amount <= 0) {
        throw new Error('Amount must be greater than zero.')
    }

    const debitAccount = await db.accounts.get(input.debitAccountId)
    const creditAccount = await db.accounts.get(input.creditAccountId)
    if (!debitAccount || !creditAccount) {
        throw new Error('Invalid account selected.')
    }

    const now = nowIso()
    const entryId = nextId('je')

    const entry: JournalEntry = {
        id: entryId,
        entryNo: buildEntryNo(input.date),
        date: input.date,
        description: input.description.trim(),
        createdAt: now,
        updatedAt: now,
        syncStatus: 'pending',
    }

    const lines: JournalLine[] = [
        {
            id: nextId('jl'),
            entryId,
            accountId: input.debitAccountId,
            side: 'debit',
            amount,
            createdAt: now,
        },
        {
            id: nextId('jl'),
            entryId,
            accountId: input.creditAccountId,
            side: 'credit',
            amount,
            createdAt: now,
        },
    ]

    await db.transaction('rw', db.journalEntries, db.journalLines, async () => {
        await db.journalEntries.add(entry)
        await db.journalLines.bulkAdd(lines)
    })

    return entryId
}

export interface TrialBalanceRow {
    accountId: string
    accountCode: string
    accountName: string
    debit: number
    credit: number
}

export async function getTrialBalance(): Promise<TrialBalanceRow[]> {
    const [accounts, lines] = await Promise.all([
        db.accounts.toArray(),
        db.journalLines.toArray(),
    ])

    const rowsByAccount = new Map<string, TrialBalanceRow>()
    for (const account of accounts) {
        rowsByAccount.set(account.id, {
            accountId: account.id,
            accountCode: account.code,
            accountName: account.name,
            debit: 0,
            credit: 0,
        })
    }

    for (const line of lines) {
        const row = rowsByAccount.get(line.accountId)
        if (!row) {
            continue
        }
        if (line.side === 'debit') {
            row.debit = normalizeAmount(row.debit + line.amount)
        } else {
            row.credit = normalizeAmount(row.credit + line.amount)
        }
    }

    return [...rowsByAccount.values()].sort((a, b) => a.accountCode.localeCompare(b.accountCode))
}
