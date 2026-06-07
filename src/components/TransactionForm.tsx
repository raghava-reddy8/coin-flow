import { useEffect, useState } from 'react'
import {
    Alert,
    Box,
    Button,
    InputAdornment,
    ListSubheader,
    MenuItem,
    Paper,
    Stack,
    TextField,
    Typography,
} from '@mui/material'
import { initializeAccountingDb, listAccounts, postJournalEntry } from '../db/accounting'
import type { Account } from '../db/db'

interface TransactionFormProps {
    onCancel?: () => void
    onSaved?: () => void
}

function TransactionForm({ onCancel, onSaved }: TransactionFormProps) {
    const [accounts, setAccounts] = useState<Account[]>([])
    const [message, setMessage] = useState('')
    const [error, setError] = useState('')

    const [form, setForm] = useState({
        shortTitle: '',
        amount: '',
        date: new Date().toISOString().slice(0, 10),
        debitMainAccountId: '',
        debitSubAccountId: '',
        creditMainAccountId: '',
        creditSubAccountId: '',
    })

    const mainAccounts = accounts.filter((account) => !account.parentId)
    const subAccounts = accounts.filter((account) => account.parentId)

    const debitSubAccounts = subAccounts.filter((account) => account.parentId === form.debitMainAccountId)
    const creditSubAccounts = subAccounts.filter((account) => account.parentId === form.creditMainAccountId)

    useEffect(() => {
        const load = async () => {
            try {
                await initializeAccountingDb()
                const rows = await listAccounts()
                setAccounts(rows)
                const rootAccounts = rows.filter((account) => !account.parentId)
                setForm((prev) => ({
                    ...prev,
                    debitMainAccountId: prev.debitMainAccountId || rootAccounts[0]?.id || '',
                    creditMainAccountId: prev.creditMainAccountId || rootAccounts[1]?.id || rootAccounts[0]?.id || '',
                }))
            } catch (err) {
                setError(err instanceof Error ? err.message : 'Failed to load accounts')
            }
        }

        void load()
    }, [])

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setMessage('')
        setError('')
        setForm({ ...form, [e.target.name]: e.target.value })
    }

    const handleDebitMainChange = (value: string) => {
        setMessage('')
        setError('')
        setForm((prev) => ({
            ...prev,
            debitMainAccountId: value,
            debitSubAccountId: '',
        }))
    }

    const handleCreditMainChange = (value: string) => {
        setMessage('')
        setError('')
        setForm((prev) => ({
            ...prev,
            creditMainAccountId: value,
            creditSubAccountId: '',
        }))
    }

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault()

        try {
            const debitAccountId = form.debitSubAccountId || form.debitMainAccountId
            const creditAccountId = form.creditSubAccountId || form.creditMainAccountId
            const amount = Number(form.amount)

            if (!form.shortTitle.trim()) {
                throw new Error('Short title is required.')
            }

            await postJournalEntry({
                date: form.date,
                description: form.shortTitle.trim(),
                amount,
                debitAccountId,
                creditAccountId,
            })

            setMessage('Journal entry posted successfully.')
            setForm((prev) => ({
                ...prev,
                amount: '',
                shortTitle: '',
            }))
            onSaved?.()
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Failed to save journal entry')
        }
    }

    const handleCancel = () => {
        setMessage('')
        setError('')
        setForm((prev) => ({
            ...prev,
            amount: '',
            shortTitle: '',
            debitSubAccountId: '',
            creditSubAccountId: '',
        }))
        onCancel?.()
    }

    return (
        <Box sx={{ p: 2, maxWidth: 400, mx: 'auto' }}>
            <Paper sx={{ p: 3 }}>
                <Typography variant="h6" gutterBottom>
                    Add Transaction
                </Typography>

                {message ? <Alert severity="success">{message}</Alert> : null}
                {error ? <Alert severity="error">{error}</Alert> : null}

                <Box
                    component="form"
                    onSubmit={handleSubmit}
                    sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}
                >
                    <TextField
                        label="Date"
                        name="date"
                        type="date"
                        value={form.date}
                        onChange={handleChange}
                        fullWidth
                    />

                    <TextField
                        label="Short Title"
                        name="shortTitle"
                        value={form.shortTitle}
                        onChange={handleChange}
                        fullWidth
                        slotProps={{
                            htmlInput: {
                                maxLength: 50,
                            },
                        }}
                        helperText={`${form.shortTitle.length}/50`}
                    />

                    <TextField
                        label="Amount"
                        name="amount"
                        type="number"
                        value={form.amount}
                        onChange={handleChange}
                        fullWidth
                        slotProps={{
                            input: {
                                startAdornment: <InputAdornment position="start">₹</InputAdornment>,
                            },
                            htmlInput: {
                                step: 'any',
                                min: '0',
                            },
                        }}
                    />

                    <TextField
                        select
                        label="Debit Main Account"
                        name="debitMainAccountId"
                        value={form.debitMainAccountId}
                        onChange={(e) => handleDebitMainChange(e.target.value)}
                        fullWidth
                    >
                        <ListSubheader>Main Accounts</ListSubheader>
                        {mainAccounts.map((account) => (
                            <MenuItem key={account.id} value={account.id}>
                                {account.code} - {account.name}
                            </MenuItem>
                        ))}
                    </TextField>

                    <TextField
                        select
                        label="Debit Sub Account (optional)"
                        name="debitSubAccountId"
                        value={form.debitSubAccountId}
                        onChange={handleChange}
                        fullWidth
                    >
                        <MenuItem value="">Use Main Account</MenuItem>
                        {debitSubAccounts.map((account) => (
                            <MenuItem key={account.id} value={account.id}>
                                {account.code} - {account.name}
                            </MenuItem>
                        ))}
                    </TextField>

                    <TextField
                        select
                        label="Credit Main Account"
                        name="creditMainAccountId"
                        value={form.creditMainAccountId}
                        onChange={(e) => handleCreditMainChange(e.target.value)}
                        fullWidth
                    >
                        <ListSubheader>Main Accounts</ListSubheader>
                        {mainAccounts.map((account) => (
                            <MenuItem key={account.id} value={account.id}>
                                {account.code} - {account.name}
                            </MenuItem>
                        ))}
                    </TextField>

                    <TextField
                        select
                        label="Credit Sub Account (optional)"
                        name="creditSubAccountId"
                        value={form.creditSubAccountId}
                        onChange={handleChange}
                        fullWidth
                    >
                        <MenuItem value="">Use Main Account</MenuItem>
                        {creditSubAccounts.map((account) => (
                            <MenuItem key={account.id} value={account.id}>
                                {account.code} - {account.name}
                            </MenuItem>
                        ))}
                    </TextField>

                    <Stack direction="row" spacing={1.5}>
                        <Button type="submit" variant="contained" color="info" fullWidth>
                            Save
                        </Button>
                        <Button type="button" variant="contained" color="error" onClick={handleCancel} fullWidth>
                            Cancel
                        </Button>
                    </Stack>
                </Box>
            </Paper>
        </Box>
    )
}

export default TransactionForm
