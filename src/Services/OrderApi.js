import axios from "axios";
import axiosInstance from "../api/axiosInstance";
export const orderApi= async(cart)=>{
    const payload ={
        items : cart.map(item =>({
                id :item.id,
                quantity :item.count,
                label :item.label,
                price : item.price,
                size : item.quantity,
                units :item.units

        }))
    };
    const response = await axiosInstance.post("/placeOrder",payload);
    return response.data;
}