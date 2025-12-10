import usePayHistory from "../../hooks/usePayHistory";
import ErrorPage from "../ErrorPage";
import LoadingSpinner from "../shared/LoadingSpinner";
import { format } from "date-fns";
const PaymentHistory = () => {
  const [payments, isLoading, isError] = usePayHistory();
  if (isLoading) return <LoadingSpinner />;
  if (isError) return <ErrorPage />;
  return (
    <div>
      <h1>Payment History {payments.length}</h1>
      {payments.length < 1 ? (
        <p>No Payment History</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="table table-zebra">
            {/* head */}
            <thead>
              <tr>
                <th></th>
                <th>Name</th>
                <th>Amount</th>
                <th>Paid Time</th>
                <th>Transaction Id</th>
              </tr>
            </thead>
            <tbody>
              {payments.map((payment, i) => (
                <tr key={payment._id}>
                  <th>{i + 1}</th>
                  <td className="text-nowrap">Cy Ganderton</td>
                  <td className="text-nowrap">${payment.amount}</td>
                  <td className="text-nowrap">
                    {format(new Date(payment.paidAt), "MM-dd-yyyy")}
                  </td>
                  <td className="text-nowrap">{payment.transactionId}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default PaymentHistory;
