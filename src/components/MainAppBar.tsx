import AppBar from '@mui/material/AppBar'
import Box from '@mui/material/Box'
import IconButton from '@mui/material/IconButton'
import MenuItem from '@mui/material/MenuItem'
import Select from '@mui/material/Select'
import Toolbar from '@mui/material/Toolbar'
import Typography from '@mui/material/Typography'
import MenuIcon from '@mui/icons-material/Menu'
import ArrowBackIcon from '@mui/icons-material/ArrowBack'
import type { TimeframeOption } from './TimeframeTabs'

interface MainAppBarProps {
    title?: string
    onBack?: () => void
    view?: TimeframeOption
    month?: number
    year?: number
    onMonthChange?: (month: number) => void
    onYearChange?: (year: number) => void
}

const monthNames = [
    'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
    'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec',
]

function MainAppBar({
    title = 'Coin Flow',
    onBack,
    view,
    month,
    year,
    onMonthChange,
    onYearChange,
}: MainAppBarProps) {
    const currentYear = new Date().getFullYear()
    const yearOptions = Array.from({ length: 8 }, (_, idx) => currentYear - 5 + idx)
    const showMonthFilter = view === 'daily' || view === 'calendar'
    const showYearFilter = view === 'monthly'

    return (
        <AppBar position="sticky" color="primary" elevation={0}>
            <Toolbar>
                {onBack ? (
                    <IconButton size="large" edge="start" color="inherit" aria-label="go back" onClick={onBack} sx={{ mr: 2 }}>
                        <ArrowBackIcon />
                    </IconButton>
                ) : (
                    <IconButton size="large" edge="start" color="inherit" aria-label="menu" sx={{ mr: 2 }}>
                        <MenuIcon />
                    </IconButton>
                )}
                <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
                    {title}
                </Typography>

                {showMonthFilter && typeof month === 'number' ? (
                    <Box sx={{ minWidth: 96 }}>
                        <Select
                            value={month}
                            size="small"
                            onChange={(e) => onMonthChange?.(Number(e.target.value))}
                            sx={{ color: 'text.primary', '.MuiOutlinedInput-notchedOutline': { borderColor: 'divider' } }}
                        >
                            {monthNames.map((name, idx) => (
                                <MenuItem key={name} value={idx}>{name}</MenuItem>
                            ))}
                        </Select>
                    </Box>
                ) : null}

                {showYearFilter && typeof year === 'number' ? (
                    <Box sx={{ minWidth: 96 }}>
                        <Select
                            value={year}
                            size="small"
                            onChange={(e) => onYearChange?.(Number(e.target.value))}
                            sx={{ color: 'text.primary', '.MuiOutlinedInput-notchedOutline': { borderColor: 'divider' } }}
                        >
                            {yearOptions.map((yearOption) => (
                                <MenuItem key={yearOption} value={yearOption}>{yearOption}</MenuItem>
                            ))}
                        </Select>
                    </Box>
                ) : null}
            </Toolbar>
        </AppBar>
    )
}

export default MainAppBar
