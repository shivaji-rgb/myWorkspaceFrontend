import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login(){
    const[userName,setUserName] = useState("");
    const[password,setPassword] = useState("");
    const navigate =useNavigate();

const handleLogins = async ()=>{
    const res = await fetch("http://localhost:8080/login",{
        method : "POST",
        headers :{
            "Content-Type":"application/json"
        },
        body : JSON.stringify({
            userName,
            password
        })
    });
    if(res.ok){
    const data = await res.text();
    localStorage.setItem("token",data);
    navigate("/order");
    alert("loged in successfully with token "+data);
    }else{
        alert("login falied");
    }
};



    return(
    <div className="container mt-5">
        <label className="form-label">UserName</label>
        <input className="form-control" type="text" value={userName} onChange={(e)=>setUserName(e.target.value)}/>
        <label className="form-label">Password</label>
        <input className="form-control" type="password" value={password} onChange={(e)=>setPassword(e.target.value)}/>
         <button className="btn btn-primary mt-3"onClick={handleLogins}>Login</button>


    </div>
    );
}
export default Login;