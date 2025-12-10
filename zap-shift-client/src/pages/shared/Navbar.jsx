import { NavLink } from "react-router";
import { Button1, Button2 } from "../../components/ButtonComponent";
import LogoComponent from "../../components/LogoComponent";
import Container from "./Container";
import useAuth from "../../hooks/useAuth";
import toast from "react-hot-toast";

const Navbar = () => {
  const {user, logOut} = useAuth()
  const handleLogout = async () =>{
    try {
      await logOut()
      toast.success("logout successfully!")
    } catch (error) {
      if(error) toast.error("no logout")
    }
  }
  const links = (
    <>
      <NavLink to="/services">Services</NavLink>
      <NavLink to="/sendParcel">Send a Parcel</NavLink>
      <NavLink to="/beARider">Be a Rider</NavLink>
      <NavLink to="/coverage">Coverage Areas</NavLink>
      {user && (
        <>
          <NavLink to="/dashboard/my-parcels">My Parcels</NavLink>
          <NavLink to="/dashboard">Dashboard</NavLink>
        </>
      )}
      <NavLink to="/about">About Us</NavLink>
    </>
  );
  return (
    <nav className="z-50 dark:text-gray-300 dark:bg-black/30 bg-white/30 fixed w-full backdrop-blur-sm">
      <Container className="navbar justify-between">
        <LogoComponent />
        <div className="hidden lg:flex">
          <ul className="menu menu-horizontal text-base gap-6 font-medium">
            {links}
          </ul>
        </div>
        <div className="md:flex hidden items-center gap-4">
          {user ? (
            <Button2 onClick={handleLogout}>LogOut</Button2>
          ) : (
            <Button2 to="/login">Sign In</Button2>
          )}
          <Button1 to="/beARider">Be a rider</Button1>
        </div>
      </Container>
    </nav>
  );
}

export default Navbar