import { format } from "date-fns";
import useDeliveryStatus from "../../hooks/useDeliveryStatus"
import AssignModal from "../shared/modals/AssignModal";

const AssignRiders = () => {
  const [parcels] = useDeliveryStatus()
  return (
    <div>
      <h2>Assign Riders : {parcels.length}</h2>
      {parcels.length < 1 ? (
        <p>No Assign Reders Available</p>
      ) : (
        <div className="overflow-x-auto rounded-box border border-base-content/5 bg-base-100">
          <table className="table">
            {/* head */}
            <thead>
              <tr>
                <th>No</th>
                <th>Name</th>
                <th>Cost</th>
                <th>TrackingId</th>
                <th>Created At</th>
                <th>Pickup District</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {parcels.map((parcel, i) => (
                <tr key={parcel._id}>
                  <th>{i+1}</th>
                  <td className="text-nowrap">{parcel.parcelName}</td>
                  <td className="text-nowrap">{parcel.cost}</td>
                  <td className="text-nowrap">{parcel.trackingId}</td>
                  <td className="text-nowrap">{format(new Date(parcel.createdAt), "P")}</td>
                  <td className="text-nowrap">{parcel.senderDistrict}</td>
                  <td className="text-nowrap">
                    <AssignModal parcel={parcel} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default AssignRiders