import { useQuery } from "@tanstack/react-query"
import useAxiosSecure from "./useAxiosSecure"
import useAuth from "./useAuth"

const usePayHistory = () => {
    const axiosSecure = useAxiosSecure()
    const {user} = useAuth()
  const {data: payments=[], isLoading, isError} = useQuery({
    queryKey: ["payments", user.email],
    queryFn: async () => {
        const { data } = await axiosSecure.get(`/payments?email=${user.email}`);
        return data
    }
  })
  return [payments, isLoading, isError];
}

export default usePayHistory