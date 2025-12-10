import { Link } from "react-router"
import useAuth from "../hooks/useAuth"
import useGetRoleAdmin from "../hooks/useGetRoleAdmin"
import LoadingSpinner from "../pages/shared/LoadingSpinner"

const AdminRouter = ({children}) => {
  const {loading} = useAuth()
  const {role, isLoading} = useGetRoleAdmin()
  if(isLoading || loading) return <LoadingSpinner />
  if(role !== "admin") return (
    <div>
      <h1>You Are Forbidden to Access This Page</h1>
      <p>Please contact the administrator if you belive this an error.</p>
      <Link to="/" className="btn btn-primary text-black/80">Home</Link>
      <Link to="/dashboard" className="btn btn-primary text-black/80">Go to Dashboard</Link>
    </div>
  );
  return children
}

export default AdminRouter