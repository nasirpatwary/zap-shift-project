import useGetRiders from "../../hooks/useGetRiders";
import { BsPersonFillCheck } from "react-icons/bs";
import { IoPersonRemoveSharp } from "react-icons/io5";
import { FaTrashCan } from "react-icons/fa6";
import LoadingSpinner from "../shared/LoadingSpinner";
import ErrorPage from "../ErrorPage";
import usePatchRider from "../../hooks/usePatchRider";
import useDeleteRider from "../../hooks/useDeleteRider";
import clsx from "clsx";
const ApproveRiders = () => {
  const [riders, isLoading, isError] = useGetRiders();
  const {mutateAsync} = usePatchRider()
  const {mutateAsync: mutateAsyncDelete} = useDeleteRider()
  if(isLoading) return <LoadingSpinner />
  if(isError) return <ErrorPage />
  
  const handleAcceptRider = async rider =>{
    const updateDoc = { status: "approved", email: rider.email,  id: rider._id };
    await mutateAsync(updateDoc)
  }
  const handleRejectRider = async rider =>{
    const updateDoc = { status: "rejected",  email: rider.email, id: rider._id };
    await mutateAsync(updateDoc)
  }
  const handleDeleteRider = async id =>{
    await mutateAsyncDelete(id);
  }
  return (
    <div>
      <h3>Riders Pending Approval: {riders.length}</h3>
      {riders.length < 1 ? (
        <p>No Apply Riders Available</p>
      ) : (
        <div className="overflow-x-auto rounded-box border border-base-content/5 bg-base-100">
          <table className="table">
            {/* head */}
            <thead>
              <tr>
                <th></th>
                <th>Name</th>
                <th>Email</th>
                <th>District</th>
                <th>Appliction Status</th>
                <th>Work Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {riders.map((rider, i) => (
                <tr key={rider._id}>
                  <th>{i + 1}</th>
                  <td className="text-nowrap">{rider.name}</td>
                  <td className="text-nowrap">{rider.email}</td>
                  <td className="text-nowrap">{rider.district}</td>
                  <td className="text-nowrap">
                    <span
                      className={clsx("badge", {
                        "badge-dash badge-accent": rider.status === "approved",
                        "badge-outline badge-soft badge-warning":
                          rider.status === "pending",
                        "badge-soft badge-error": rider.status === "rejected",
                      })}
                    >
                      {rider.status}
                    </span>
                  </td>
                  <td className="text-nowrap">{rider.workStatus}</td>
                  <td className="text-nowrap space-x-4">
                    <button
                      onClick={() => handleAcceptRider(rider)}
                      className={`btn btn-square hover:bg-primary`}
                    >
                      <BsPersonFillCheck size={18} />
                    </button>
                    <button
                      onClick={() => handleRejectRider(rider)}
                      className="btn btn-square hover:bg-primary"
                    >
                      <IoPersonRemoveSharp size={16} />
                    </button>
                    <button
                      onClick={() => handleDeleteRider(rider._id)}
                      className="btn btn-square hover:bg-primary"
                    >
                      <FaTrashCan size={15} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default ApproveRiders;
