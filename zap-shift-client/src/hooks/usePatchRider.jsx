import { useMutation, useQueryClient } from "@tanstack/react-query"
import useAxiosSecure from "./useAxiosSecure"
import {toast} from "react-hot-toast"
const usePatchRider = () => {
    const queryClient = useQueryClient()
    const axiosSecure = useAxiosSecure()
    const mutation = useMutation({
      mutationFn: async ({ id, ...updateDoc }) => {
        const { data } = await axiosSecure.patch(`/riders/${id}/approved`, updateDoc);
        return data
      },
      onSuccess: (data) => {
        toast.success(`Rider has been ${data.status}!`);
        queryClient.invalidateQueries({ queryKey: ["riders"] });
      },
      onError: (error) => toast.error(error.message),
    });
  return mutation;
}

export default usePatchRider