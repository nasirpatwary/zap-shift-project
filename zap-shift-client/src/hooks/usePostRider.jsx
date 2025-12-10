import { useMutation, useQueryClient } from "@tanstack/react-query"
import useAxiosSecure from "./useAxiosSecure";
import toast from "react-hot-toast";

const usePostRider = () => {
  const queryClient = useQueryClient()
  const axiosSecure = useAxiosSecure()
  const mutation = useMutation({
    mutationFn: async (reder) => {
    await axiosSecure.post("/riders", reder)
    },
    onSuccess: () =>{
        toast.success("your application has submitted!")
        queryClient.invalidateQueries({ queryKey: ["riders"] });
    },
    onError : (error) => toast.error(error.message)
  });
  return mutation;
}

export default usePostRider