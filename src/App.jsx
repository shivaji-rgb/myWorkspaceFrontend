import Header from "./components/Header";
import Navbar from "./components/Navigation";
import {BrowserRouter} from "react-router-dom";
import AllRoutes from "./AppRouts/AllRoutes";
import { Box } from "@mui/material";
import { useState } from "react";
function App(){
  const [cart ,setCart] = useState([]);
  return(
  <BrowserRouter>
  <Navbar/>
  <Header/>
  
  <Box sx={{mt:3}}>
  <AllRoutes  cart={cart} setCart={setCart} />
  </Box>
  </BrowserRouter>
  )
}
export default App;