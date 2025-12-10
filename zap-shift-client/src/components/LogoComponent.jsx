import { Link } from "react-router"
import logo from "../assets/logo.png"
const LogoComponent = () => {
  return (
    <Link to="/">
      <div className="flex place-items-end">
        <img className="dark:invert" src={logo} alt="Brand Logo" />
        <h2 className="text-2xl font-bold -ml-3">ZapShift</h2>
      </div>
    </Link>
  );
}

export default LogoComponent