import axios from "axios"
const instance = axios.create({
  baseURL: import.meta.env.VITE_LOCAL_HOST,
});
const useAxiosPublic = () => {
  return instance
};

export default useAxiosPublic;
