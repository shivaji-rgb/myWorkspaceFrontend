import axios from "axios";

console.log("Axios version:", axios.VERSION);
  const axiosInstance =
    axios.create({
        baseURL:"http://localhost:8080/",
        headers:{
            "Content-Type":"application/json"

        },
        timeout:10000
    });


//intersecting the request
axiosInstance.interceptors.request.use(
    (config)=>{
          console.log("Request headers BEFORE send:", config.headers);
        const token = localStorage.getItem("token");
        if(token){
              if (!config.headers) config.headers = {};
      // Set Authorization properly
      config.headers['Authorization'] = `Bearer ${token}`;
        console.log("Request headers after send:", config.headers);
        }
        return config;
    },
    (error)=>Promise.reject(error)
);

axiosInstance.interceptors.response.use(
    (resonse)=>resonse,
    (error)=>{
         if (error.response?.status === 401) {
      console.error("Unauthorized - token invalid or expired");
      // optional: redirect to login
    }
        return Promise.reject(error)}
)

export default axiosInstance;