import { useMutation, useQueryClient } from "@tanstack/react-query"
import useAxiosSecure from "./useAxiosSecure"
import toast from "react-hot-toast"

const useAcceptAndRejcetDelivery = () => {
  const axiosSecure = useAxiosSecure()
  const queryClient = useQueryClient()
  const mutation = useMutation({
    mutationFn: async ({id, ...statusInfo}) => {
        const { data } = await axiosSecure.patch(
          `/parcels/${id}/status`,
          statusInfo
        );
        return data
    },
    onSuccess: (data) => {
        toast.success(`delivery status ${data.deliveryStatus.split("_").join(" ")}`);
        queryClient.invalidateQueries({queryKey: ["parcels"]})
    },
    onError: error => toast.error(error.message)
  })
  return mutation
}

export default useAcceptAndRejcetDelivery