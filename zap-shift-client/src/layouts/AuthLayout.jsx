import { Outlet } from "react-router";
import Container from "../pages/shared/Container";
import LogoComponent from "../components/LogoComponent";
import logo from "../assets/authImage.png";
const AuthLayout = () => {
  return (
    <Container>
      <LogoComponent />
      <div className="md:flex justify-between items-center">
        <div className="flex-1">
          <Outlet />
        </div>
        <div className="flex-1">
          <img src={logo} alt="Auth Logo" />
        </div>
      </div>
    </Container>
  );
};

export default AuthLayout;
