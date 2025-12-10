import { useQuery } from "@tanstack/react-query"
import useAxiosSecure from "./useAxiosSecure"

const useAdminStats = () => {
  const axiosSecure = useAxiosSecure()
  const { data: deliveryStatus = [] } = useQuery({
    queryKey: ["delivery-status"],
    queryFn: async () => {
        const { data } = await axiosSecure.get(
          "/parcels/delivery-status/stats"
        );
        return data
    }
  })
  return [deliveryStatus]
}

export default useAdminStats