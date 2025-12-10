import { useMutation } from "@tanstack/react-query"
import useAxiosPublic from "./useAxiosPublic"

const useCreateUsers = () => {
  const axiosPublic = useAxiosPublic()
  const mutation = useMutation({
    mutationFn: async (users) => {
         const { data } = await axiosPublic.post("/users", users);
         return data
    }
  });
  return mutation
}

export default useCreateUsers