import { useMutation, useQueryClient } from "@tanstack/react-query";
import useAxiosSecure from "./useAxiosSecure";
import toast from "react-hot-toast";

const useDeleteParcel = () => {
  const axiosSecure = useAxiosSecure();
  const queryClient = useQueryClient();
  const { mutateAsync } = useMutation({
    mutationFn: async (id) => {
      await axiosSecure.delete(`/parcels/${id}`);
    },
    onSuccess: () => {
      toast.success("deleted successfully!");
      queryClient.invalidateQueries({ queryKey: ["parcels"] });
    },
    onError: (error) => toast.error(error.message),
  });
  return [mutateAsync];
};

export default useDeleteParcel;
