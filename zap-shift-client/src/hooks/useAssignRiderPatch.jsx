import { useMutation, useQueryClient } from "@tanstack/react-query";
import useAxiosSecure from "./useAxiosSecure";
import toast from "react-hot-toast";

const useAssignRiderPatch = () => {
  const axiosSecure = useAxiosSecure();
  const queryClient = useQueryClient()
  const mutation = useMutation({
    mutationFn: async ({parcelId, ...rederAssignInfo}) => {
      await axiosSecure.patch(`/parcels/${parcelId}/assign`, rederAssignInfo)
    },
    onSuccess: () =>{
        toast.success("rider has been assign  ed!")
        queryClient.invalidateQueries({queryKey: ["parcels"]})
    },
    onError: error => toast.error(error.message)
  })
  return mutation
}

export default useAssignRiderPatch