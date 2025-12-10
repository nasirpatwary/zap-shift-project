import { useQuery } from "@tanstack/react-query";
import useAxiosSecure from "./useAxiosSecure";
const useDeliveryStatus = () => {
  const axiosSecure = useAxiosSecure();
  const {
    data: parcels = [],
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["parcels", "delivery-status"],
    queryFn: async () => {
      const { data } = await axiosSecure.get(
        `/parcels?deliveryStatus=pending_pickup`
      );
      return data;
    },
  });
  return [parcels, isLoading, isError];
};

export default useDeliveryStatus;
