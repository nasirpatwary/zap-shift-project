import useCompletedTask from "../../hooks/useCompletedTask"

const CompletedDeliveries = () => {
  const [parcels] = useCompletedTask();
  console.log(parcels);
  const calculatePayout = parcel => {
    if (parcel.senderDistrict === parcel.receiverDistrict) {
      return parcel.cost * 0.8
    }else{
      return parcel.cost * 0.6
    }
  }
  return (
    <div>
      CompletedDeliveries : {parcels.length}
      {parcels.length < 1 ? (
        <p>No Completed Task Available</p>
      ) : (
        <div className="overflow-x-auto rounded-box border border-base-content/5 bg-base-100">
          <table className="table">
            {/* head */}
            <thead>
              <tr>
                <th>#</th>
                <th>Name</th>
                <th>Cost</th>
                <th>Payout</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {parcels.map((parcel, i) => (
                <tr key={parcel._id}>
                  <th>{i + 1}</th>
                  <td>{parcel.parcelName}</td>
                  <td>{parcel.cost}</td>
                  <td>{calculatePayout(parcel)}</td>
                  <td>
                    <button className="btn btn-sm text-black/80 btn-primary">
                      Cash Out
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
}

export default CompletedDeliveries