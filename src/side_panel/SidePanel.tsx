import AppBar from '@mui/material/AppBar'
import Toolbar from '@mui/material/Toolbar'
import Typography from '@mui/material/Typography'

export function SidePanel() {
  return (
    <>
      <AppBar>
        <Toolbar>
          <Typography component="h1">
            Pull requests
          </Typography>
        </Toolbar>
      </AppBar>
    </>
  )
}