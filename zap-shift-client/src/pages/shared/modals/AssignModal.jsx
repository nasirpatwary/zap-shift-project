import { useRef, useState } from "react";
import useSelectRiderDistrict from "../../../hooks/useSelectRiderDistrict";
import useAssignRiderPatch from "../../../hooks/useAssignRiderPatch";

const AssignModal = ({ parcel }) => {
  const {mutateAsync} = useAssignRiderPatch()
  const [selectParcel, setSelectParcel] = useState(null)
  const [riders] = useSelectRiderDistrict(selectParcel)
  const riderModalRef = useRef(null);
  const handleAssignRiderModal = (parcel) => {
    setSelectParcel(parcel);
    riderModalRef.current.showModal();
  };
  const handleAssignRiderModalClose = () => {
    riderModalRef.current.close();
  };

  const handleAssignRider = async rider => {
    const riderAssignInfo = {
      riderId: rider._id,
      riderName: rider.name,
      riderEmail: rider.email,
      parcelId: selectParcel._id,
      trackingId: selectParcel.trackingId,
    };
    await mutateAsync(riderAssignInfo)
  }
  return (
    <>
      <button
        onClick={() => handleAssignRiderModal(parcel)}
        className="btn btn-sm text-black/80 btn-primary"
      >
        Find Riders
      </button>
      <dialog
        ref={riderModalRef}
        className="modal modal-bottom sm:modal-middle"
      >
        <div className="modal-box">
          <h3 className="font-bold text-lg">Assign Riders! {riders.length}</h3>
          <div className="overflow-x-auto rounded-box border border-base-content/5 bg-base-100">
            <table className="table">
              {/* head */}
              <thead>
                <tr>
                  <th>No</th>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {riders.map((rider, i) => (
                  <tr key={rider._id}>
                    <th>{i+1}</th>
                    <td>{rider.name}</td>
                    <td>{rider.email}</td>
                    <td>
                      <button
                        onClick={()=> {
                            handleAssignRiderModalClose()
                            handleAssignRider(rider)
                        }}
                        className="btn btn-sm text-black/80 btn-primary"
                      >
                        Assign
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="modal-action">
            <button onClick={handleAssignRiderModalClose} className="btn">
              Close
            </button>
          </div>
        </div>
      </dialog>
    </>
  );
};

export default AssignModal;
