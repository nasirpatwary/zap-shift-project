import { useMutation, useQueryClient } from "@tanstack/react-query"
import useAxiosSecure from "./useAxiosSecure"
import toast from "react-hot-toast"

const useDeleteRider = () => {
    const axiosSecure = useAxiosSecure()
    const queryClient = useQueryClient()
    const mutation = useMutation({
        mutationFn: async (id) => {
           await axiosSecure.delete(`/riders/${id}`) 
        },
        onSuccess: () => {
            toast.success("Rider has been deleted!")
            queryClient.invalidateQueries({queryKey: ["riders"]})
        },
        onError: (error) => toast.error(error.message) 
    })
  return mutation;
}

export default useDeleteRider