import Dexie from 'dexie'
import type { Table } from 'dexie'

export type AccountType =
    | 'asset'
    | 'liability'
    | 'equity'
    | 'income'
    | 'expense'

export type EntrySide = 'debit' | 'credit'

export interface Account {
    id: string
    code: string
    name: string
    type: AccountType
    parentId?: string
    createdAt: string
}

export interface JournalEntry {
    id: string
    entryNo: string
    date: string
    description: string
    updatedAt: string
    createdAt: string
    syncStatus: 'pending' | 'synced' | 'failed'
}

export interface JournalLine {
    id: string
    entryId: string
    accountId: string
    side: EntrySide
    amount: number
    createdAt: string
}

export interface RecordItem {
    id: string
    title: string
    amount: number
    updatedAt: string
    deleted?: boolean
    syncStatus: 'pending' | 'synced' | 'failed'
}

export interface AppMeta {
    key: string
    value: string
}

export class AppDB extends Dexie {
    accounts!: Table<Account, string>
    journalEntries!: Table<JournalEntry, string>
    journalLines!: Table<JournalLine, string>
    records!: Table<RecordItem, string>
    meta!: Table<AppMeta, string>

    constructor() {
        super('offlineSyncDB')
        this.version(1).stores({
            records: 'id, updatedAt, syncStatus',
            meta: 'key',
        })

        this.version(2).stores({
            accounts: 'id, code, name, type, createdAt',
            journalEntries: 'id, entryNo, date, updatedAt, syncStatus',
            journalLines: 'id, entryId, accountId, side, createdAt',
            records: 'id, updatedAt, syncStatus',
            meta: 'key',
        })

        this.version(3).stores({
            accounts: 'id, code, name, type, parentId, createdAt',
            journalEntries: 'id, entryNo, date, updatedAt, syncStatus',
            journalLines: 'id, entryId, accountId, side, createdAt',
            records: 'id, updatedAt, syncStatus',
            meta: 'key',
        })
    }
}

export const db = new AppDB()
