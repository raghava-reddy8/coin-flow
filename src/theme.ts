import { createTheme } from '@mui/material/styles'

const theme = createTheme({
    palette: {
        mode: 'dark',
        primary: {
            main: '#f2d230',
            light: '#f8e27b',
            dark: '#c8a800',
            contrastText: '#090909',
        },
        info: {
            // Diluted blue for save actions
            main: '#4f7aa6',
            light: '#7095bc',
            dark: '#3f6388',
            contrastText: '#f6f9ff',
        },
        error: {
            // Tainted red for cancel and destructive actions
            main: '#b85b5b',
            light: '#cf7b7b',
            dark: '#9f4747',
            contrastText: '#fff5f5',
        },
        background: {
            default: '#000000',
            paper: '#0a0a0a',
        },
        text: {
            primary: '#f5f5f5',
            secondary: '#b7b7b7',
        },
        divider: '#242424',
    },
    shape: {
        borderRadius: 12,
    },
    components: {
        MuiCssBaseline: {
            styleOverrides: {
                html: {
                    backgroundColor: '#000000',
                },
                body: {
                    backgroundColor: '#000000',
                },
                '#root': {
                    minHeight: '100vh',
                    backgroundColor: '#000000',
                },
            },
        },
        MuiAppBar: {
            styleOverrides: {
                root: {
                    backgroundColor: '#000000',
                    borderBottom: '1px solid #f2d230',
                },
            },
        },
        MuiPaper: {
            styleOverrides: {
                root: {
                    backgroundImage: 'none',
                    border: '1px solid #1a1a1a',
                },
            },
        },
        MuiTabs: {
            styleOverrides: {
                indicator: {
                    backgroundColor: '#f2d230',
                },
            },
        },
        MuiTab: {
            styleOverrides: {
                root: {
                    color: '#a8a8a8',
                    '&.Mui-selected': {
                        color: '#f2d230',
                    },
                },
            },
        },
        MuiBottomNavigation: {
            styleOverrides: {
                root: {
                    backgroundColor: '#000000',
                    borderTop: '1px solid #1f1f1f',
                },
            },
        },
        MuiBottomNavigationAction: {
            styleOverrides: {
                root: {
                    color: '#9a9a9a',
                    '&.Mui-selected': {
                        color: '#f2d230',
                    },
                },
            },
        },
        MuiFab: {
            styleOverrides: {
                root: {
                    boxShadow: '0 8px 24px rgba(242, 210, 48, 0.25)',
                },
            },
        },
        MuiSelect: {
            styleOverrides: {
                select: {
                    whiteSpace: 'nowrap',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                    minWidth: 0,
                },
            },
        },
        MuiMenuItem: {
            styleOverrides: {
                root: {
                    whiteSpace: 'nowrap',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                    maxWidth: '100%',
                },
            },
        },
    },
})

export default theme
