import { useQuery } from "@tanstack/react-query"
import useAuth from "./useAuth"
import useAxiosSecure from "./useAxiosSecure"

const useAssignedDeliveries = () => {
    const axiosSecure = useAxiosSecure()
    const {user} = useAuth()
    const {data: parcels=[]} = useQuery({
      queryKey: ["parcels", user?.email, "driver_assigned"],
      queryFn: async () => {
        const {data} = await axiosSecure.get(`/parcels/rider?riderEmail=${user.email}&deliveryStatus=driver_assigned`)
        return data
      }
    });
  return [parcels]
}

export default useAssignedDeliveries