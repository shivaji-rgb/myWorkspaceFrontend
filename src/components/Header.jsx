import {AppBar,Box,Toolbar,Typography} from "@mui/material"
function Header(){
return(
    <AppBar position="sticky" color="primary">
        <Toolbar sx={{justifyContent:"center"}}>
            <Box sx={{display:"flex", flexDirection:"column"}}>
            <Typography variant="h6">
             Dumbry Farms </Typography>
               <Typography variant="body2" >  ...Where Quality Reaches The Price
            </Typography>
            </Box>
        </Toolbar>
    </AppBar>
)
}
export default Header;