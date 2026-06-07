import { Box, Tab, Tabs } from '@mui/material'

export const timeframeOptions = ['daily', 'calendar', 'weekly', 'monthly', 'total'] as const

export type TimeframeOption = (typeof timeframeOptions)[number]

interface TimeframeTabsProps {
    value: TimeframeOption
    onChange: (value: TimeframeOption) => void
}

function TimeframeTabs({ value, onChange }: TimeframeTabsProps) {
    const currentIndex = timeframeOptions.indexOf(value)

    const handleTabChange = (_event: React.SyntheticEvent, nextIndex: number) => {
        onChange(timeframeOptions[nextIndex])
    }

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

        if (deltaX < 0 && currentIndex < timeframeOptions.length - 1) {
            onChange(timeframeOptions[currentIndex + 1])
        }

        if (deltaX > 0 && currentIndex > 0) {
            onChange(timeframeOptions[currentIndex - 1])
        }
    }

    return (
        <Box
            sx={{ borderBottom: 1, borderColor: 'divider', bgcolor: 'background.paper' }}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
        >
            <Tabs
                value={currentIndex}
                onChange={handleTabChange}
                variant="scrollable"
                scrollButtons="auto"
                allowScrollButtonsMobile
            >
                <Tab label="Daily" />
                <Tab label="Calendar" />
                <Tab label="Weekly" />
                <Tab label="Monthly" />
                <Tab label="Total" />
            </Tabs>
        </Box>
    )
}

export default TimeframeTabs
