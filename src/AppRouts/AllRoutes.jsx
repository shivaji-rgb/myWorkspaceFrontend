import{Routes,Route} from "react-router-dom";
import Login from "../components/login";
import Order from "../components/Order";
import Cart from "../components/Cart";
function AllRoutes({ cart, setCart }){
    return(
        <Routes>
            <Route path="/" element={<Login/>}/>
            <Route path="/order" element={<Order cart={cart} setCart={setCart} />
}/>

              <Route path="/cart" element={<Cart cart={cart}/>}/>
        </Routes>
    )
}
export default AllRoutes;