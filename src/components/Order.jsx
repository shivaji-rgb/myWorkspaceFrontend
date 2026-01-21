import { useState } from "react";
import MilkCard from "./MilkCard";
import "./Order.css";
import { Button } from "@mui/material";
import { useNavigate } from "react-router-dom";

function Order({cart =[],setCart}){
    const navigate = useNavigate();


    const addItem = (item)=>{
setCart((prev)=>{
    const existed = prev.find(p=>p.id===item.id);
        if(existed){
         return   prev.map(p=>p.id===item.id?{...p,count:p.count+1}:p);
        }
        return [...prev,{...item,count:1}]
})


}
const removeItem = (item)=>{
    setCart((prev)=>{
        const existed= prev.find(p=>p.id===item.id);
        if(existed){
          return  prev.map((p)=>p.id===item.id?{...p,count:p.count-1}:p)
            .filter(p=>p.count>0);
        }
        return prev;
    }

)
}

    const milkPackets = [{id:1,label:"cowMilk",price :30,quantity :500 ,units:"ml"}
        ,{id:2,label:"cowMilk",price :60,quantity : 1, units :"litr"}
        ,{id:3,label:"bufMilk",price :40,quantity :500, units :"ml"}
    ,{id:4,label:"bufMilk",price :80,quantity : 1,units :"litre"}];
    

return(
    <>
    <div className="card-container">
        
       {milkPackets.map((obj)=>
        <MilkCard
        key={obj.id}
        label={obj.label}
        price={obj.price}
        quantity={obj.quantity}
        units={obj.units}
        addItem={()=>addItem(obj)}
        removeItem={()=>removeItem(obj)}
        />
      ) }
       

    </div>
    {
        cart.length>0 && (
            <Button variant="contained"
            color="success"
            onClick={()=>navigate("/cart")}>
                Continue To Order
            </Button>
        )
    }
    <pre style={{ background: "#f4f4f4", padding: "10px" }}>
  {JSON.stringify(cart, null, 2)}
</pre>
    </>
)
}
export default Order;