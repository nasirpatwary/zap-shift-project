import useGetRoleAdmin from "../../../hooks/useGetRoleAdmin"
import LoadingSpinner from "../../shared/LoadingSpinner"
import DashboardAdmin from "./DashboardAdmin"
import DashboardRider from "./DashboardRider"
import DashboardUser from "./DashboardUser"

const DashboardHome = () => {
    const {role, isLoading} = useGetRoleAdmin()
   if (isLoading) return <LoadingSpinner />
   if (role === "admin") return <DashboardAdmin />
   if (role === "rider") return <DashboardRider />
  return <DashboardUser />
}

export default DashboardHome