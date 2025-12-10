import { FaLinkedinIn, FaFacebookF } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { IoLogoYoutube } from "react-icons/io5";

import LogoComponent from "../../components/LogoComponent";

const Footer = () => {
  return (
    <footer className="footer footer-horizontal text-white/80 footer-center bg-[#001] p-10">
      <aside className="space-y-3">
        <LogoComponent />
        <p className="max-w-[74ch]">
          Enjoy fast, reliable parcel delivery with real-time tracking and zero
          hassle. From personal packages to business shipments — we deliver on
          time, every time.
        </p>
      </aside>
      <nav className="navbar-center hidden lg:flex">
        <ul className="menu menu-horizontal px-1">
          <li>
            <a>Services</a>
          </li>
          <li>
            <a>Coverage</a>
          </li>
          <li>
            <a>About Us</a>
          </li>
          <li>
            <a>Pricing</a>
          </li>
          <li>
            <a>Be a Rider</a>
          </li>
        </ul>
      </nav>
      <nav className="flex flex-wrap gap-6">
        <FaLinkedinIn size={24} />
        <FaXTwitter size={24} />
        <FaFacebookF size={24} />
        <IoLogoYoutube size={24} />
      </nav>
    </footer>
  );
};

export default Footer;
