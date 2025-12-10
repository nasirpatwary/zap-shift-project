import { useParams } from "react-router";
import useSingleParcel from "../../hooks/useSingleParcel";
import LoadingSpinner from "../shared/LoadingSpinner";
import ErrorPage from "../ErrorPage";
import usePostPayment from "../../hooks/usePostPayment";
const PaymentTwo = () => {
    const {parcelId} = useParams()
    const [mutateAsync, isPending] = usePostPayment()
     const [parcel, isLoading, isError] = useSingleParcel(parcelId);
     if (isLoading) return <LoadingSpinner />;
     if (isError) return <ErrorPage />;
     const handlePostPayment = async () =>{
        const paymentInof = {
            cost: parcel.cost,
            parcelId: parcel._id,
            senderEmail: parcel.senderEmail,
            parcelName: parcel.parcelName,
            trackingId: parcel.trackingId
        }
        await mutateAsync(paymentInof)
     }
  return (
    <div>
      <h2>{parcel.parcelName} for : $ {parcel.cost} Taka</h2>
      <button
        onClick={handlePostPayment}
          className="btn btn-sm btn-primary text-black/80"
        >
          {isPending ? "Procesing.." : "Pay"}
        </button>
    </div>
  );
}

export default PaymentTwo