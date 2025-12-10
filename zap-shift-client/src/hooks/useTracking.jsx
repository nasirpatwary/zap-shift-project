import { useQuery } from "@tanstack/react-query";
import useAxiosPublic from "./useAxiosPublic";

const useTracking = (trackingId) => {
  const axiosPublic = useAxiosPublic()
  const {data: trackings=[]} = useQuery({
    queryKey: ["trackings"],
    queryFn: async () => {
        const {data} = await axiosPublic.get(`/trackings/${trackingId}/logs`)
        return data
    }
  })
  return [trackings];
};

export default useTracking