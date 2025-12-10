import useAcceptAndRejcetDelivery from "../../hooks/useAcceptAndRejcetDelivery";
import useAssignedDeliveries from "../../hooks/useAssignedDeliveries";

const AssignedDeliveries = () => {
  const [parcels] = useAssignedDeliveries();
  const { mutateAsync } = useAcceptAndRejcetDelivery();
  const handleUpdateStatus = async (parcel, status) => {
    const statusInfo = {
      deliveryStatus: status,
      riderId: parcel.riderId,
      id: parcel._id,
      trackingId: parcel.trackingId
    };
    await mutateAsync(statusInfo);
  };
  return (
    <div>
      <h2>Assigned Deliveries: {parcels.length}</h2>
      {parcels.length < 1 ? (
        <p>No Assigned Deliveries Available</p>
      ) : (
        <div className="overflow-x-auto rounded-box border border-base-content/5 bg-base-100">
          <table className="table">
            {/* head */}
            <thead>
              <tr>
                <th></th>
                <th>Name</th>
                <th>Delivery Status</th>
                <th>Actions</th>
                <th>Others Actions</th>
              </tr>
            </thead>
            <tbody>
              {parcels.map((parcel, i) => (
                <tr key={parcel._id}>
                  <th>{i + 1}</th>
                  <td className="text-nowrap">{parcel.parcelName}</td>
                  <td className="text-nowrap">{parcel.deliveryStatus}</td>
                  <td className="text-nowrap space-x-4">
                    {parcel.deliveryStatus === "driver_assigned" ? (
                      <>
                        <button
                          onClick={() =>
                            handleUpdateStatus(parcel, "driver_arriving")
                          }
                          className="btn btn-primary text-black/80 btn-xs"
                        >
                          Accepted
                        </button>
                        <button
                          // onClick={() =>
                          //   handleUpdateStatus(parcel, "pending_pickup")
                          // }
                          className="btn btn-warning text-black/80 btn-xs"
                        >
                          Rejected
                        </button>
                      </>
                    ) : (
                      <span>Accepted</span>
                    )}
                  </td>
                  <td className="text-nowrap space-x-4">
                    {parcel.deliveryStatus === "parcel_picked_up" ? (
                      <span>{parcel.deliveryStatus}</span>
                    ) : (
                      <button
                        onClick={() =>
                          handleUpdateStatus(parcel, "parcel_picked_up")
                        }
                        className="btn btn-primary text-black/80 btn-xs"
                      >
                        Mark as pick up
                      </button>
                    )}
                    <button
                      onClick={() =>
                        handleUpdateStatus(parcel, "parcel_delivered")
                      }
                      className="btn btn-primary text-black/80 btn-xs"
                    >
                      Mark as Delivered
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

export default AssignedDeliveries;
