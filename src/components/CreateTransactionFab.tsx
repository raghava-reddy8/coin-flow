import AddIcon from '@mui/icons-material/Add'
import Fab from '@mui/material/Fab'

interface CreateTransactionFabProps {
    onClick: () => void
}

function CreateTransactionFab({ onClick }: CreateTransactionFabProps) {
    return (
        <Fab
            color="primary"
            aria-label="add transaction"
            onClick={onClick}
            sx={{ position: 'fixed', right: 24, bottom: 88, zIndex: 1200 }}
        >
            <AddIcon />
        </Fab>
    )
}

export default CreateTransactionFab
