import { createBrowserRouter } from "react-router";
import MainLayout from "../layouts/MainLayout";
import Home from "../pages/Home/Home/Home";
import Coverage from "../pages/Coverage";
import axios from "axios";
import AuthLayout from "../layouts/AuthLayout";
import Login from "../pages/auth/Login";
import Register from "../pages/auth/Register";
import BeARider from "../pages/Home/BeARider";
import PrivateRouter from "../private/PrivateRouter";
import SendParcel from "../pages/Home/SendParcel";
import DashboardLayout from "../layouts/DashboardLayout";
import MyParcels from "../pages/Dashboard/MyParcels";
import ErrorPage from "../pages/ErrorPage";
import LoadingSpinner from "../pages/shared/LoadingSpinner";
// import Payment from "../pages/Dashboard/Payment";
import PaymentSuccss from "../pages/Dashboard/PaymentSuccss";
import PaymentCancel from "../pages/Dashboard/PaymentCancel";
import PaymentTwo from "../pages/Dashboard/PaymentTwo";
import PaymentHistory from "../pages/Dashboard/PaymentHistory";
import ApproveRiders from "../pages/Dashboard/ApproveRiders";
import MenageUsers from "../pages/Dashboard/MenageUsers";
import AdminRouter from "../private/AdminRouter";
import AssignRiders from "../pages/Dashboard/AssignRiders";
import AssignedDeliveries from "../pages/Dashboard/AssignedDeliveries";
import RiderRouter from "../private/RiderRouter";
import CompletedDeliveries from "../pages/Dashboard/CompletedDeliveries";
import ParcelTrack from "../pages/shared/ParcelTrack";
import DashboardHome from "../pages/Dashboard/DashboardHome/DashboardHome";
export const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    errorElement: <ErrorPage />,
    hydrateFallbackElement: <LoadingSpinner />,
    children: [
      {
        index: true,
        Component: Home,
      },
      {
        path: "coverage",
        Component: Coverage,
        loader: async () => await axios.get("/serviceCenters.json"),
      },
      {
        path: "trackings/:trackingId",
        Component: ParcelTrack,
      },
      {
        path: "beARider",
        element: (
          <PrivateRouter>
            <BeARider />
          </PrivateRouter>
        ),
        loader: async () => await axios.get("/serviceCenters.json"),
      },
      {
        path: "sendParcel",
        element: (
          <PrivateRouter>
            <SendParcel />
          </PrivateRouter>
        ),
        loader: async () => await axios.get("/serviceCenters.json"),
      },
    ],
  },
  {
    path: "/",
    element: <AuthLayout />,
    children: [
      {
        path: "login",
        Component: Login,
      },
      {
        path: "register",
        Component: Register,
      },
    ],
  },
  {
    path: "dashboard",
    element: (
      <PrivateRouter>
        <DashboardLayout />
      </PrivateRouter>
    ),
    children: [
      {
        index: true,
        Component: DashboardHome
      },
      {
        path: "my-parcels",
        Component: MyParcels,
      },
      // {
      //   path: "payment/:parcelId",
      //   Component: Payment,
      // },
      {
        path: "payment/:parcelId",
        Component: PaymentTwo,
      },
      {
        path: "payment-history",
        Component: PaymentHistory,
      },
      {
        path: "payment-success",
        Component: PaymentSuccss,
      },
      {
        path: "payment-cancelled",
        Component: PaymentCancel,
      },

      // admin only router
      {
        path: "approve-riders",
        element: (
          <AdminRouter>
            <ApproveRiders />
          </AdminRouter>
        ),
      },
      {
        path: "assign-riders",
        element: (
          <AdminRouter>
            <AssignRiders />
          </AdminRouter>
        ),
      },
      {
        path: "menage-users",
        element: (
          <AdminRouter>
            <MenageUsers />
          </AdminRouter>
        ),
      },

      // rider only router
      {
        path: "assigned-deliveries",
        element: (
          <RiderRouter>
            <AssignedDeliveries />
          </RiderRouter>
        ),
      },
      {
        path: "completed-deliveries",
        element: (
          <RiderRouter>
            <CompletedDeliveries />
          </RiderRouter>
        ),
      },
    ],
  },
]);
