import { useQuery } from "@tanstack/react-query";
import useAxiosSecure from "./useAxiosSecure";

const useGetRiders = () => {
    const axiosSecure = useAxiosSecure()
  const {data: riders=[], isLoading, isError} = useQuery({
    queryKey: ["riders"],
    queryFn: async () => {
        const {data} = await axiosSecure.get("/riders") 
        return data
    }
  });
  return [riders, isLoading, isError];
};

export default useGetRiders;
