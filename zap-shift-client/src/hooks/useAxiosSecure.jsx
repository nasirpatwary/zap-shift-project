import axios from "axios";
import { useEffect } from "react";
import useAuth from "./useAuth";
import {useNavigate} from "react-router"
const instance = axios.create({
  baseURL: import.meta.env.VITE_LOCAL_HOST,
});
const useAxiosSecure = () => {
  const navigate = useNavigate()
  const {user, logOut} = useAuth()
  console.log(user)
  useEffect(()=> {
    // interceptors request
    const reqInterceptors = instance.interceptors.request.use((config) => {
      config.headers.Authorization = `Bearer ${user?.accessToken}`;
      return config;
    });
    // interceptors response
    const resInterceptors = instance.interceptors.response.use(
      (response) =>{
        return response;
      },
       async (error) => {
        const status = error.status
        if(status === 401 || status === 403) {
          await logOut()
          navigate("/login")
        }
        return Promise.reject(error);
      }
    );
    return () => {
      instance.interceptors.request.eject(reqInterceptors);
      instance.interceptors.response.eject(resInterceptors);
    };
  }, [user, logOut, navigate])
  return instance
}

export default useAxiosSecure