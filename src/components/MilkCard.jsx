import {Button,Stack} from "@mui/material"
import {IconButton} from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import RemoveIcon from "@mui/icons-material/Remove";
function MilkCard({label,price,quantity,units,addItem,removeItem}){
    return(
    <div className="card">
      <h2>{label}</h2>
      <p>price {price}</p>
      <p>{quantity} {units}</p>
      <Stack direction="row" spacing={1}> 
      {/* <Button variant="outlined">-</Button>
      <Button variant="contained">+</Button> */}
      <IconButton size="small" onClick={addItem}>
        <AddIcon />
      </IconButton>
      <IconButton size="samll" onClick={removeItem}><RemoveIcon /></IconButton>
      
      </Stack>
    </div>
    )
}
export default MilkCard;