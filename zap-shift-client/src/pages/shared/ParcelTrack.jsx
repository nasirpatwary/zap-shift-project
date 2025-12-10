import { useParams } from "react-router";
import Container from "./Container";
import useTracking from "../../hooks/useTracking";
import { format } from "date-fns";

const ParcelTrack = () => {
  const { trackingId } = useParams();
  const [trackings] = useTracking(trackingId);
  return (
    <Container>
      <h2>ParcelTrack : {trackingId}</h2>
      <p>Logs so for: {trackings.length}</p>
      <div>
        <ul className="timeline timeline-vertical">
          {trackings.map((log) => (
            <li key={log._id}>
              <div className="timeline-start">
                {format(new Date("2025-01-12T16:27:00"), "dd-MM-yyyy h:mm a")}
              </div>
              <div className="timeline-middle">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                  className="h-5 w-5"
                >
                  <path
                    fillRule="evenodd"
                    d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z"
                    clipRule="evenodd"
                  />
                </svg>
              </div>
              <div className="timeline-end timeline-box">{log.details}</div>
              <hr />
            </li>
          ))}
        </ul>
      </div>
    </Container>
  );
};

export default ParcelTrack;
