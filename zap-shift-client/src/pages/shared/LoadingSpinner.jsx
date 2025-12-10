import { RotatingLines } from "react-loader-spinner";
const LoadingSpinner = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-[calc(100vh-334px)]">
      <RotatingLines
        visible={true}
        height="96"
        width="96"
        color="grey"
        strokeWidth="5"
        animationDuration="0.75"
        ariaLabel="rotating-lines-loading"
        wrapperStyle={{}}
        wrapperClass=""
      />
    </div>
  );
};

export default LoadingSpinner;
