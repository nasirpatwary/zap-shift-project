import useMyParcels from "../../hooks/useMyParcels";
import ErrorPage from "../ErrorPage";
import LoadingSpinner from "../shared/LoadingSpinner";
import { FaMagnifyingGlass } from "react-icons/fa6";
import { CiEdit } from "react-icons/ci";
import { FaTrashCan } from "react-icons/fa6";
import toast from "react-hot-toast";
import useDeleteParcel from "../../hooks/useDeleteParcel";
import { Link } from "react-router";
const MyParcels = () => {
  const [parcels, isLoading, isError] = useMyParcels();
  const [mutateAsync] = useDeleteParcel();
  if (isLoading) return <LoadingSpinner />;
  if (isError) return <ErrorPage />;
  const handleDelete = (id) => {
    toast((t) => (
      <div className="space-y-4 text-gray-900 dark:text-gray-600">
        <p>Are you sure you want to delete?</p>
        <div className="flex justify-end gap-4">
          <button
            onClick={() => toast.dismiss(t.id)}
            className="border duration-500 border-green-600 cursor-pointer px-4 py-1 rounded font-semibold text-green-600 dark:text-green-400 dark:border-green-400"
          >
            No
          </button>
          <button
            onClick={async () => {
              toast.dismiss(t.id);
              await mutateAsync(id);
            }}
            className="border duration-500 border-red-600 cursor-pointer px-4 py-1 rounded font-semibold text-red-600 dark:text-red-400 dark:border-red-400"
          >
            Yes
          </button>
        </div>
      </div>
    ));
  };
  return (
    <>
      {parcels.length < 1 ? (
        <p>No Parcel available</p>
      ) : (
        <div className="overflow-x-auto rounded-box border border-base-content/5 bg-base-100">
          <table className="table">
            {/* head */}
            <thead>
              <tr>
                <th>NO</th>
                <th>Name</th>
                <th>Cost</th>
                <th>Payment</th>
                <th>TrackingId</th>
                <th>Delivered Status</th>
                <th>Acctions</th>
              </tr>
            </thead>
            <tbody>
              {parcels.map((parcel, i) => (
                <tr key={parcel._id}>
                  <th>{i + 1}</th>
                  <td className="text-nowrap">{parcel.parcelName}</td>
                  <td className="text-nowrap">{parcel.cost}</td>
                  <td className="text-nowrap">
                    {parcel.paymentStatus === "paid" ? (
                      <span className="badge badge-soft badge-success">
                        Paid
                      </span>
                    ) : (
                      <Link
                        to={`/dashboard/payment/${parcel._id}`}
                        className="btn btn-sm btn-primary text-black/80"
                      >
                        Pay
                      </Link>
                    )}
                  </td>
                  <td className="text-nowrap">
                    <Link to={`/trackings/${parcel.trackingId}`}>
                      {parcel.trackingId}
                    </Link>
                  </td>
                  <td className="text-nowrap">
                    <span className="badge badge-soft badge-warning">
                      {parcel.deliveryStatus}
                    </span>
                  </td>
                  <td className="text-nowrap space-x-4">
                    <button className="btn btn-square hover:bg-primary">
                      <FaMagnifyingGlass size={16} />
                    </button>
                    <button className="btn btn-square hover:bg-primary">
                      <CiEdit size={24} />
                    </button>
                    <button
                      onClick={() => handleDelete(parcel._id)}
                      className="btn btn-square hover:bg-primary"
                    >
                      <FaTrashCan size={18} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </>
  );
};

export default MyParcels;
