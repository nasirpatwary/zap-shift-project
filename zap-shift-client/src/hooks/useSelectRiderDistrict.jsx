import { useQuery } from "@tanstack/react-query"
import useAxiosSecure from "./useAxiosSecure"

const useSelectRiderDistrict = (selectParcel) => {
  const axiosSecure = useAxiosSecure()
  const { data: riders = [] } = useQuery({
    queryKey: ["riders", selectParcel?.senderDistrict, "available"],
    enabled: !! selectParcel,
    queryFn: async () => {
      const { data } = await axiosSecure.get(
        `/riders?status=approved&district=${selectParcel.senderDistrict}&workStatus=available`
      );
      return data;
    },
  });
  return [riders]
}

export default useSelectRiderDistrict