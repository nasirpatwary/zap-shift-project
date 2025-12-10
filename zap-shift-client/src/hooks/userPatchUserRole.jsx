import { useMutation, useQueryClient } from "@tanstack/react-query"
import useAxiosSecure from "./useAxiosSecure"
import {toast} from "react-hot-toast"
const userPatchUserRole = () => {
    const queryClient = useQueryClient()
    const axiosSecure = useAxiosSecure()
    const mutation = useMutation({
        mutationFn: async ({id, ...updateRole}) => {
        const {data} = await axiosSecure.patch(`/users/${id}/role`, updateRole)
        return data
        },
        onSuccess: (data) => {
            toast.success(`admin ${data.name} successfully!`)
            queryClient.invalidateQueries({queryKey: ["users"]})
        },
        onError: (error) => toast.error(error.message)
    })
  return mutation
}

export default userPatchUserRole