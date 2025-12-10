import { useMutation, useQueryClient } from "@tanstack/react-query"
import toast from "react-hot-toast"
import useAxiosSecure from "./useAxiosSecure"

const usePostPayment = () => {
    const axiosSecure = useAxiosSecure()
    const queryClient = useQueryClient()
    const {mutateAsync, isPending} = useMutation({
        mutationFn: async (paymentInfo) => {
        const {data} = await axiosSecure.post("/create-checkout-session", paymentInfo);
        // window.location.assign(data.url)
        window.location.href=data.url
        },
        onSuccess: () => {
            toast.success("payment successfully!")
            queryClient.invalidateQueries({queryKey: ["parcels"]})
        },
        onError: (error) => toast.error(error.message)
    })
  return [mutateAsync, isPending];
}

export default usePostPayment