import Container from "../shared/Container"
import booking from "../../assets/bookingIcon.png"
const HowItWorks = () => {
  return (
    <Container className="mt-16">
      <h3 className="text-2xl md:text-3xl font-bold text-secondary dark:text-gray-300">
        How it Works
      </h3>
      <div className="grid md:grid-cols-3 lg:grid-cols-4 gap-4 mt-8">
        <div className="shadow rounded-xl p-4 space-y-2">
          <img src={booking} alt="" />
          <h5 className="text-xl font-bold text-secondary dark:text-gray-300">
            Booking Pick & Drop
          </h5>
          <p className="text-gray-500 dark:text-gray-400">
            From personal packages to business shipments — we deliver on time,
            every time.
          </p>
        </div>
        <div className="shadow rounded-xl p-4 space-y-2">
          <img src={booking} alt="" />
          <h5 className="text-xl font-bold text-secondary dark:text-gray-300">
            Cash On Delivery
          </h5>
          <p className="text-gray-500 dark:text-gray-400">
            From personal packages to business shipments — we deliver on time,
            every time.
          </p>
        </div>
        <div className="shadow rounded-xl p-4 space-y-2">
          <img src={booking} alt="" />
          <h5 className="text-xl font-bold text-secondary dark:text-gray-300">
            Delivery Hub
          </h5>
          <p className="text-gray-500 dark:text-gray-400">
            From personal packages to business shipments — we deliver on time,
            every time.
          </p>
        </div>
        <div className="shadow rounded-xl p-4 space-y-2">
          <img src={booking} alt="" />
          <h5 className="text-xl font-bold text-secondary dark:text-gray-300">
            Booking SME & Corporate
          </h5>
          <p className="text-gray-500 dark:text-gray-400">
            From personal packages to business shipments — we deliver on time,
            every time.
          </p>
        </div>
      </div>
    </Container>
  );
}

export default HowItWorks