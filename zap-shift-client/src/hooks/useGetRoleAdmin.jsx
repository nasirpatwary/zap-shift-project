import { useQuery } from "@tanstack/react-query"
import useAuth from "./useAuth"
import useAxiosSecure from "./useAxiosSecure"

function useGetRoleAdmin() {
  const {user, loading} = useAuth()
  const axiosSecure = useAxiosSecure()
  const {data: role = "user",isLoading} = useQuery({
    queryKey: ["user-role", user?.email],
    enabled: !! loading,
    queryFn: async () => {
        const {data} = await axiosSecure.get(`/users/${user.email}/role`)
        return data?.role
    }
  })
  return {role, isLoading}
}

export default useGetRoleAdmin