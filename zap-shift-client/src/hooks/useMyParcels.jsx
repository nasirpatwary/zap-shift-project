import { useQuery } from "@tanstack/react-query"
import useAxiosSecure from "./useAxiosSecure"
import useAuth from "./useAuth"

const useMyParcels = () => {
    const axiosSecure = useAxiosSecure()
    const {user} = useAuth()
    const {data: parcels = [], isLoading, isError} = useQuery({
        queryKey: ["parcels", user?.email],
        queryFn: async () => {
            const {data} = await axiosSecure.get(`/parcels?email=${user.email}`)
            return data
        },
    })
  return [parcels, isLoading, isError]
}

export default useMyParcels