import { useRouteError, Link } from "react-router";
import { Button2 } from "../components/ButtonComponent";

const ErrorPage = () => {
  const error = useRouteError();
  const status = error?.status || 404;
  const message =
    error?.statusText || error?.message || "Something went wrong!";

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100 text-center px-6">
      <h1 className="text-7xl font-extrabold text-red-600">{status}</h1>

      <h2 className="text-3xl font-semibold mt-4">{message}</h2>

      <p className="text-gray-600 mt-2 max-w-md">
        The page you are looking for might be removed or temporarily
        unavailable.
      </p>

      <Button2 to="/" className="">
        Go Back Home
      </Button2>
    </div>
  );
};

export default ErrorPage;
