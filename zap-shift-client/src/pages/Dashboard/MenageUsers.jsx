import { FaSearch, FaUserShield } from "react-icons/fa";
import { FiShieldOff } from "react-icons/fi";
import useGetUsers from "../../hooks/useGetUsers";
import LoadingSpinner from "../shared/LoadingSpinner";
import ErrorPage from "../ErrorPage";
import { format } from "date-fns";
import clsx from "clsx";
import userPatchUserRole from "../../hooks/userPatchUserRole";
import toastifyNotification from "../../utils/toastifyNotification";
import { useState } from "react";

const MenageUsers = () => {
  const [search, setSearch] = useState("")
  const [users, isLoading, isError] = useGetUsers(search);
  const { mutateAsync } = userPatchUserRole();
  // search problem for loading spinner
  // if (isLoading) return <LoadingSpinner />;
  // if (isError) return <ErrorPage />;

  const handleAdminUpdate = async (id) => {
    const updateRole = { role: "admin", id };
    toastifyNotification(updateRole, mutateAsync)
  };
  const handleRemoveFormAmin = async (id) => {
    const updateRole = { role: "user", id };
    toastifyNotification(updateRole, mutateAsync)
  };
  return (
    <div>
      <h3>Menagement Users: {users.length}</h3>
      <div className="text-center">
        <FaSearch />
        <input
          className="grow input outline-none focus:outline-1"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          type="search"
          required
          placeholder="Search users..."
        />
      </div>
      {users.length < 1 ? (
        <p>No Users Available</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="table">
            {/* head */}
            <thead>
              <tr>
                <th>#</th>
                <th>Name</th>
                <th>Job</th>
                <th>Admin</th>
                <th>AdminAction</th>
                <th>Time</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {users.map((user, i) => (
                <tr key={user._id}>
                  <th>{i + 1}</th>
                  <td className="text-nowrap">
                    <div className="flex items-center gap-3">
                      <img
                        className="rounded-full size-10"
                        referrerPolicy="no-referrer"
                        src={user.img}
                        alt="Avatar Tailwind CSS Component"
                      />
                      <div>
                        <div className="font-bold">{user.name}</div>
                      </div>
                    </div>
                  </td>
                  <td className="text-nowrap">{user.email}</td>
                  <td className="text-nowrap">
                    <span
                      className={clsx("badge", {
                        "badge-soft badge-warning": user.role === "user",
                        "badge-soft badge-info": user.role === "rider",
                        "badge-soft badge-accent": user.role === "admin",
                      })}
                    >
                      {user.role}
                    </span>
                  </td>
                  <td className="text-nowrap cursor-pointer">
                    {user.role === "admin" ? (
                      <FiShieldOff
                        onClick={() => handleRemoveFormAmin(user._id)}
                      />
                    ) : (
                      <FaUserShield
                        onClick={() => handleAdminUpdate(user._id)}
                      />
                    )}
                  </td>
                  <td className="text-nowrap">
                    {format(new Date(user.createdAt), "P")}
                  </td>
                  <th className="text-nowrap">
                    <button className="btn btn-xs">Admin</button>
                  </th>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default MenageUsers;
