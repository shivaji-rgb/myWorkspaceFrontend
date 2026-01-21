
import {Box,Button} from "@mui/material"
function Navbar(){
    return(
        <Box sx={{display:"flex",justifyContent:"center",gap:3,bgcolor:"Menu",p:1}}>
            <Button variant="text">Home</Button>
            <Button variant="text">Orders</Button>
            <Button variant="text">Cart</Button>
            <Button variant="text">Profile</Button>

        </Box>
    )
}
export default Navbar;