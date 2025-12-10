import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import useAxiosSecure from "./useAxiosSecure";
const useSendParcel = () => {
  const queryClient = useQueryClient();
  const axiosSecure = useAxiosSecure();
  const { mutateAsync } = useMutation({
    mutationFn:  async (newParcel) => {
      return await axiosSecure.post("/parcels", newParcel);
    },
    onSuccess: () => {
      toast.success("Parcel has created Please Pay!");
      queryClient.invalidateQueries({queryKey: ["parcels"]})
    },
    onError: (error) => toast.error(error.message)
  });
  return [mutateAsync];
};

export default useSendParcel;
