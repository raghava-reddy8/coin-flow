import Paper from '@mui/material/Paper'
import BottomNavigation from '@mui/material/BottomNavigation'
import BottomNavigationAction from '@mui/material/BottomNavigationAction'
import ReceiptLongIcon from '@mui/icons-material/ReceiptLong'
import DonutLargeIcon from '@mui/icons-material/DonutLarge'
import AccountBalanceWalletIcon from '@mui/icons-material/AccountBalanceWallet'
import MoreHorizIcon from '@mui/icons-material/MoreHoriz'

export const navOptions = ['transactions', 'charts', 'accounts', 'more'] as const

export type NavOption = (typeof navOptions)[number]

interface BottomNavBarProps {
    value: NavOption
    onChange: (value: NavOption) => void
}

function BottomNavBar({ value, onChange }: BottomNavBarProps) {
    return (
        <Paper
            elevation={8}
            sx={{ position: 'fixed', bottom: 0, left: 0, right: 0, zIndex: 1200 }}
        >
            <BottomNavigation value={value} onChange={(_event, nextValue) => onChange(nextValue)}>
                <BottomNavigationAction label="Transaction" value="transactions" icon={<ReceiptLongIcon />} />
                <BottomNavigationAction label="Charts" value="charts" icon={<DonutLargeIcon />} />
                <BottomNavigationAction label="Accounts" value="accounts" icon={<AccountBalanceWalletIcon />} />
                <BottomNavigationAction label="More" value="more" icon={<MoreHorizIcon />} />
            </BottomNavigation>
        </Paper>
    )
}

export default BottomNavBar
