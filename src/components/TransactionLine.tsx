import {
    Box,
    Divider,
    Typography,
    type SvgIconProps,
} from '@mui/material'
import AttachMoneyIcon from '@mui/icons-material/AttachMoney'
import DirectionsBusIcon from '@mui/icons-material/DirectionsBus'
import HealthAndSafetyIcon from '@mui/icons-material/HealthAndSafety'
import HomeIcon from '@mui/icons-material/Home'
import LocalGroceryStoreIcon from '@mui/icons-material/LocalGroceryStore'
import MovieIcon from '@mui/icons-material/Movie'
import RestaurantIcon from '@mui/icons-material/Restaurant'
import SavingsIcon from '@mui/icons-material/Savings'
import WorkIcon from '@mui/icons-material/Work'

export type TransactionKind = 'income' | 'expense'

export interface TransactionLineData {
    id: string
    category: string
    note: string
    fromAccount: string
    toAccount: string
    amount: number
    kind: TransactionKind
}

const categoryIconMap: Record<string, React.ComponentType<SvgIconProps>> = {
    Salary: WorkIcon,
    Groceries: LocalGroceryStoreIcon,
    Food: RestaurantIcon,
    Transport: DirectionsBusIcon,
    Rent: HomeIcon,
    Investment: SavingsIcon,
    Health: HealthAndSafetyIcon,
    Entertainment: MovieIcon,
}

interface TransactionLineProps {
    item: TransactionLineData
}

function TransactionLine({ item }: TransactionLineProps) {
    const IconComponent = categoryIconMap[item.category] ?? AttachMoneyIcon

    return (
        <>
            <Box sx={{ display: 'flex', gap: 1.5, alignItems: 'flex-start', py: 1.25 }}>
                <Box sx={{ mt: 0.2 }}>
                    <IconComponent fontSize="small" color="primary" />
                </Box>

                <Box sx={{ flex: 1, minWidth: 0 }}>
                    <Typography variant="body1" sx={{ fontWeight: 600 }}>
                        {item.category}
                    </Typography>
                    <Typography variant="body2" color="text.secondary" noWrap>
                        {item.note}
                    </Typography>
                    <Typography variant="caption" color="text.secondary" noWrap>
                        {`${item.fromAccount} to ${item.toAccount}`}
                    </Typography>
                </Box>

                <Typography
                    variant="body1"
                    sx={{
                        ml: 1,
                        fontWeight: 700,
                        color: item.kind === 'income' ? 'info.main' : 'error.main',
                        whiteSpace: 'nowrap',
                    }}
                >
                    {item.kind === 'income' ? '+' : '-'}₹{item.amount.toFixed(2)}
                </Typography>
            </Box>
            <Divider />
        </>
    )
}

export default TransactionLine
