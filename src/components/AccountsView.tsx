import { useMemo, useState } from 'react'
import AddIcon from '@mui/icons-material/Add'
import {
    Box,
    Button,
    Chip,
    Dialog,
    DialogActions,
    DialogContent,
    DialogTitle,
    Divider,
    Fab,
    MenuItem,
    Paper,
    TextField,
    Typography,
} from '@mui/material'

type MainCategory = 'asset' | 'liability' | 'equity' | 'income' | 'expense'

interface AccountRecord {
    id: string
    code: string
    name: string
    category: MainCategory
    parentId?: string
}

const categoryMeta: Array<{ key: MainCategory; label: string }> = [
    { key: 'asset', label: 'Assets' },
    { key: 'liability', label: 'Liabilities' },
    { key: 'equity', label: 'Equity' },
    { key: 'income', label: 'Income' },
    { key: 'expense', label: 'Expense' },
]

const initialAccounts: AccountRecord[] = [
    { id: 'a-bank', code: '1010', name: 'Bank', category: 'asset' },
    { id: 'a-cash', code: '1000', name: 'Cash', category: 'asset' },
    { id: 'a-petty', code: '1001', name: 'Petty Cash', category: 'asset', parentId: 'a-cash' },
    { id: 'a-ar', code: '1100', name: 'Accounts Receivable', category: 'asset' },

    { id: 'l-ap', code: '2000', name: 'Accounts Payable', category: 'liability' },
    { id: 'l-loan', code: '2100', name: 'Bank Loan', category: 'liability' },

    { id: 'e-capital', code: '3000', name: 'Owner Capital', category: 'equity' },

    { id: 'i-sales', code: '4000', name: 'Sales Revenue', category: 'income' },
    { id: 'i-service', code: '4010', name: 'Service Revenue', category: 'income', parentId: 'i-sales' },

    { id: 'x-opex', code: '5000', name: 'Operating Expense', category: 'expense' },
    { id: 'x-rent', code: '5100', name: 'Rent Expense', category: 'expense', parentId: 'x-opex' },
    { id: 'x-utility', code: '5200', name: 'Utilities Expense', category: 'expense', parentId: 'x-opex' },
]

function AccountsView() {
    const [accounts, setAccounts] = useState<AccountRecord[]>(initialAccounts)
    const [open, setOpen] = useState(false)
    const [form, setForm] = useState({
        code: '',
        name: '',
        category: 'asset' as MainCategory,
        parentId: '',
    })

    const parentCandidates = useMemo(
        () => accounts.filter((account) => account.category === form.category),
        [accounts, form.category],
    )

    const handleCreate = () => {
        if (!form.code.trim() || !form.name.trim()) {
            return
        }

        const next: AccountRecord = {
            id: `acc-${crypto.randomUUID()}`,
            code: form.code.trim(),
            name: form.name.trim(),
            category: form.category,
            parentId: form.parentId || undefined,
        }

        setAccounts((prev) => [...prev, next])
        setForm({ code: '', name: '', category: form.category, parentId: '' })
        setOpen(false)
    }

    const getChildren = (parentId: string) => accounts.filter((account) => account.parentId === parentId)

    return (
        <Box sx={{ height: '100%', overflowY: 'auto', p: 2, pb: 16 }}>
            {categoryMeta.map((category) => {
                const roots = accounts.filter(
                    (account) => account.category === category.key && !account.parentId,
                )

                return (
                    <Paper key={category.key} sx={{ p: 2, mb: 2 }}>
                        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 1.25 }}>
                            <Typography variant="h6">{category.label}</Typography>
                            <Chip size="small" label={`${roots.length} main`} color="primary" variant="outlined" />
                        </Box>

                        {roots.length === 0 ? (
                            <Typography variant="body2" color="text.secondary">No accounts yet</Typography>
                        ) : (
                            roots.map((root) => {
                                const children = getChildren(root.id)
                                return (
                                    <Box key={root.id} sx={{ mb: 1.5 }}>
                                        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', py: 0.75 }}>
                                            <Typography sx={{ fontWeight: 700 }}>
                                                {/* {root.code} -  */}
                                                {root.name}
                                            </Typography>
                                            <Chip size="small" label="Main" variant="outlined" />
                                        </Box>

                                        {children.map((child) => (
                                            <Box
                                                key={child.id}
                                                sx={{
                                                    pl: 2,
                                                    py: 0.5,
                                                    display: 'flex',
                                                    alignItems: 'center',
                                                    justifyContent: 'space-between',
                                                }}
                                            >
                                                <Typography variant="body2" color="text.secondary">
                                                    {/* {child.code} -  */}
                                                    {child.name}
                                                </Typography>
                                                <Chip size="small" label="Sub" />
                                            </Box>
                                        ))}
                                        <Divider sx={{ mt: 0.75 }} />
                                    </Box>
                                )
                            })
                        )}
                    </Paper>
                )
            })}

            <Fab
                color="primary"
                aria-label="create account"
                onClick={() => setOpen(true)}
                sx={{ position: 'fixed', right: 24, bottom: 88, zIndex: 1200 }}
            >
                <AddIcon />
            </Fab>

            <Dialog open={open} onClose={() => setOpen(false)} fullWidth maxWidth="xs">
                <DialogTitle>Create Account</DialogTitle>
                <DialogContent sx={{ display: 'flex', flexDirection: 'column', gap: 2, pt: 2 }}>
                    <TextField
                        label="Code"
                        value={form.code}
                        onChange={(e) => setForm((prev) => ({ ...prev, code: e.target.value }))}
                        fullWidth
                    />

                    <TextField
                        label="Account Name"
                        value={form.name}
                        onChange={(e) => setForm((prev) => ({ ...prev, name: e.target.value }))}
                        fullWidth
                    />

                    <TextField
                        select
                        label="Main Category"
                        value={form.category}
                        onChange={(e) =>
                            setForm((prev) => ({
                                ...prev,
                                category: e.target.value as MainCategory,
                                parentId: '',
                            }))
                        }
                        fullWidth
                    >
                        {categoryMeta.map((category) => (
                            <MenuItem key={category.key} value={category.key}>
                                {category.label}
                            </MenuItem>
                        ))}
                    </TextField>

                    <TextField
                        select
                        label="Parent Account (optional)"
                        value={form.parentId}
                        onChange={(e) => setForm((prev) => ({ ...prev, parentId: e.target.value }))}
                        fullWidth
                    >
                        <MenuItem value="">None (Main account)</MenuItem>
                        {parentCandidates.map((account) => (
                            <MenuItem key={account.id} value={account.id}>
                                {account.code} - {account.name}
                            </MenuItem>
                        ))}
                    </TextField>
                </DialogContent>
                <DialogActions>
                    <Button color="error" onClick={() => setOpen(false)}>
                        Cancel
                    </Button>
                    <Button color="info" variant="contained" onClick={handleCreate}>
                        Create
                    </Button>
                </DialogActions>
            </Dialog>
        </Box>
    )
}

export default AccountsView