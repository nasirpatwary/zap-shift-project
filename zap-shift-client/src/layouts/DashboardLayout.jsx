import { NavLink, Outlet } from "react-router";
import { BiHome } from "react-icons/bi";
import { VscSettings } from "react-icons/vsc";
import { GoGitCompare } from "react-icons/go";
import { TbLayoutSidebarLeftExpand } from "react-icons/tb";
import { FaRegCreditCard } from "react-icons/fa";
import { GrBike } from "react-icons/gr";
import { FaUsers } from "react-icons/fa6";
import useGetRoleAdmin from "../hooks/useGetRoleAdmin";
import { CiDeliveryTruck } from "react-icons/ci";
import { MdAssignmentAdd, MdAssignmentTurnedIn } from "react-icons/md";
import logoImg from "../assets/logo.png";
const DashboardLayout = () => {
  const { role } = useGetRoleAdmin();
  const dashLinks = (
    <>
      <NavLink
        to="/"
        className="flex place-items-end is-drawer-close:tooltip is-drawer-close:tooltip-right"
        data-tip="ZapShift"
      >
        <img src={logoImg} alt="" />
        <span className="is-drawer-close:hidden -ml-3 text-2xl">ZapShift</span>
      </NavLink>
      <NavLink
        to="/dashboard"
        className="flex items-center gap-2 is-drawer-close:tooltip is-drawer-close:tooltip-right"
        data-tip="Dashboard"
      >
        <BiHome size={20} />
        <span className="is-drawer-close:hidden">Dashboard</span>
      </NavLink>
      <NavLink
        to="/dashboard/my-parcels"
        className="flex items-center gap-2 is-drawer-close:tooltip is-drawer-close:tooltip-right"
        data-tip="MyParcels"
      >
        <GoGitCompare size={20} />
        <span className="is-drawer-close:hidden">My Parcels</span>
      </NavLink>
      <NavLink
        to="/dashboard/payment-history"
        className="flex items-center gap-2 is-drawer-close:tooltip is-drawer-close:tooltip-right"
        data-tip="Payment History"
      >
        <FaRegCreditCard size={20} />
        <span className="is-drawer-close:hidden">Payment History</span>
      </NavLink>
      {/* rider only route */}
      {role === "rider" && (
        <>
          <NavLink
            to="/dashboard/assigned-deliveries"
            className="flex items-center gap-2 is-drawer-close:tooltip is-drawer-close:tooltip-right"
            data-tip="Assigned Deliveries"
          >
            <MdAssignmentAdd size={20} />
            <span className="is-drawer-close:hidden">Assigned Deliveries</span>
          </NavLink>
          <NavLink
            to="/dashboard/completed-deliveries"
            className="flex items-center gap-2 is-drawer-close:tooltip is-drawer-close:tooltip-right"
            data-tip="Completed Deliveries"
          >
            <MdAssignmentTurnedIn size={20} />
            <span className="is-drawer-close:hidden">Completed Deliveries</span>
          </NavLink>
        </>
      )}
      {/* admin only route */}
      {role === "admin" && (
        <>
          <NavLink
            to="/dashboard/approve-riders"
            className="flex items-center gap-2 is-drawer-close:tooltip is-drawer-close:tooltip-right"
            data-tip="Approve Riders"
          >
            <GrBike size={20} />
            <span className="is-drawer-close:hidden">Approve Riders</span>
          </NavLink>
          <NavLink
            to="/dashboard/assign-riders"
            className="flex items-center gap-2 is-drawer-close:tooltip is-drawer-close:tooltip-right"
            data-tip="Assign Riders"
          >
            <CiDeliveryTruck size={20} />
            <span className="is-drawer-close:hidden">Assign Riders</span>
          </NavLink>
          <NavLink
            to="/dashboard/menage-users"
            className="flex items-center gap-2 is-drawer-close:tooltip is-drawer-close:tooltip-right"
            data-tip="Menage Users"
          >
            <FaUsers size={20} />
            <span className="is-drawer-close:hidden">Menage Users</span>
          </NavLink>
        </>
      )}
      <NavLink
        className="flex items-center gap-2 is-drawer-close:tooltip is-drawer-close:tooltip-right"
        data-tip="Settings"
      >
        <VscSettings size={20} />
        <span className="is-drawer-close:hidden">Settings</span>
      </NavLink>
    </>
  );
  return (
    <div className="drawer lg:drawer-open">
      <input id="my-drawer-4" type="checkbox" className="drawer-toggle" />
      <div className="drawer-content">
        {/* Navbar */}
        <nav className="navbar w-full bg-base-300">
          <label
            htmlFor="my-drawer-4"
            aria-label="open sidebar"
            className="btn btn-square btn-ghost"
          >
            {/* Sidebar toggle icon */}
            <TbLayoutSidebarLeftExpand size={20} />
          </label>
          <div className="px-4">Navbar Title</div>
        </nav>
        <Outlet />
      </div>

      <div className="drawer-side is-drawer-close:overflow-visible">
        <label
          htmlFor="my-drawer-4"
          aria-label="close sidebar"
          className="drawer-overlay"
        ></label>
        <div className="flex min-h-full flex-col items-start bg-base-200 is-drawer-close:w-18 is-drawer-open:w-64 p-4">
          {/* Sidebar content here */}
          <ul className="menu text-lg space-y-3 w-full grow">
            {/* List item */}
            {dashLinks}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default DashboardLayout;
