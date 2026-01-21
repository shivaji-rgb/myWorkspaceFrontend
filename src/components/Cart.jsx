import { Button,Card, Paper, TableBody, TableCell, TableContainer, TableHead, TableRow, Typography } from "@mui/material";
import { useNavigate } from "react-router-dom";
import { orderApi } from "../Services/OrderApi";
function Cart({cart}){
    const navigate = useNavigate();

     const placeOrder= async()=>{
        try{
           const result = await orderApi(cart);
           console.log("successfully ordered",result);
           navigate("/order");
        }catch(error){
              console.log("error",error);
        }
     }


    return(
        <>
    
            <Typography variant="h5">You arec Placing Order For</Typography>
            {
<TableContainer component={Card}>
    <table>
<TableHead><TableRow >
    <TableCell>Type</TableCell>
    
    <TableCell>Size</TableCell>
    <TableCell>Quantity</TableCell>
    <TableCell>Price</TableCell>
    
</TableRow>

</TableHead>
<TableBody>
  {  cart.map((obj)=>(
<TableRow key={obj.id}>
       <TableCell>{obj.label}</TableCell>
       <TableCell>{obj.quantity} {obj.units}</TableCell>
       <TableCell>{obj.count}</TableCell>
       <TableCell>{obj.price}</TableCell>
    </TableRow>
    ))
}
</TableBody>
    </table>
</TableContainer>


};


<Button variant="contained"
            color="success"
            onClick={placeOrder}>
             Place Order
            </Button>
            </>
    )

    
}
export default Cart;