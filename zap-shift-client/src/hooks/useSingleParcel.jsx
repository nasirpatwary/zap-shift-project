import { useQuery } from "@tanstack/react-query"
import useAxiosSecure from "./useAxiosSecure"

const useSingleParcel = (id) => {
    const axiosSecure = useAxiosSecure()
    const {data: parcel={}, isLoading, isError} = useQuery({
        queryKey: ["parcels", id],
        queryFn: async () => {
        const { data } = await axiosSecure.get(`/parcels/${id}`)
        return data    
        }
    })
  return [parcel, isLoading, isError]
}

export default useSingleParcel