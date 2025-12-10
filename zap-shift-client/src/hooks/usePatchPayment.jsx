import { useMutation, useQueryClient } from "@tanstack/react-query";
import useAxiosSecure from "./useAxiosSecure";
import { toast } from "react-hot-toast";
const usePatchPayment = () => {
  const axiosSecure = useAxiosSecure();
  const queryClient = useQueryClient();
  const mutation = useMutation({
    mutationFn: async (sessionId) => {
      const { data } = await axiosSecure.patch(
        `/payment-success?session_id=${sessionId}`
      );
      console.log(data)
      return data;
    },
    onSuccess: () => {
      toast.success("Paid successfully!");
      queryClient.invalidateQueries({ queryKey: ["parcels"] });
    },
    onError: (error) => toast.error(error.message),
  });
  return mutation;
};

export default usePatchPayment;
