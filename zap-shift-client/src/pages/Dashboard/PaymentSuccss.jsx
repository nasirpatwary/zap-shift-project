import { useSearchParams } from "react-router";
import usePatchPayment from "../../hooks/usePatchPayment";
import { useEffect, useRef } from "react";
const PaymentSuccss = () => {
  const [searchParams] = useSearchParams();
  const sessionId = searchParams.get("session_id");
  const { mutateAsync, data, isSuccess } = usePatchPayment();
  const hasCalled = useRef(false);
  useEffect(() => {
    if (!sessionId) return;

    if (!hasCalled.current) {
      hasCalled.current = true;
      mutateAsync(sessionId);
    }
  }, [sessionId]);
  return (
    <div>
      <p>Payment Successfully</p>
      {isSuccess && data && (
        <>
          <p>TrackingId: {data.trackingId}</p>
          <p>TransactionId: {data.transactionId}</p>
        </>
      )}
    </div>
  );
};

export default PaymentSuccss;
