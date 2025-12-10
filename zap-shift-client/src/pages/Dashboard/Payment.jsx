// import { useParams } from "react-router"
// import useSingleParcel from "../../hooks/useSingleParcel"
// import LoadingSpinner from "../shared/LoadingSpinner";
// import ErrorPage from "../ErrorPage";
// import usePostPayment from "../../hooks/usePostPayment";

// const Payment = () => {
//     const {parcelId} = useParams()
//     const [parcel, isLoading, isError] = useSingleParcel(parcelId);
//     const [mutateAsync, isPending] = usePostPayment()
//     if(isLoading) return <LoadingSpinner />
//     if(isError) return <ErrorPage />
//     const handlePayment = async () =>{
//       const paymentInfo = {
//         cost: parcel.cost,
//         parcelId: parcel._id,
//         senderEmail: parcel.senderEmail,
//         parcelName: parcel.parcelName
//       }
//       await mutateAsync(paymentInfo)
//     }
//    return (
//      <div>
//        <h2>
//          Please Pay ${parcel.cost} for : {parcel.parcelName}
//        </h2>
//        <button
//          onClick={handlePayment}
//          className="btn btn-sm btn-primary text-black/80"
//        >
//          {isPending ? "Procesing.." : "Pay"}
//        </button>
//      </div>
//    );
// }

// export default Payment