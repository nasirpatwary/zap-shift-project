import { useQuery } from "@tanstack/react-query";
import useAxiosSecure from "./useAxiosSecure";
import useAuth from "./useAuth";

const useGetUsers = (search) => {
  const axiosSecure = useAxiosSecure();
  const { user } = useAuth();
  const {
    data: users = [],
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["users", user?.email, search],
    queryFn: async () => {
      const { data } = await axiosSecure(`/users/${user.email}?search=${search}`);
      return data;
    },
  });
  return [users, isLoading, isError];
};

export default useGetUsers;
