import { useForm } from "react-hook-form";
import Input from "../../utils/Input";
import { Link, useLocation, useNavigate } from "react-router";
import { FaRegEye, FaRegEyeSlash } from "react-icons/fa";
import { useEffect, useState } from "react";
import useAuth from "../../hooks/useAuth";
import toast from "react-hot-toast";
import SocialLoing from "./SocialLoing";

const Login = () => {
  const [visible, setVisible] = useState(false);
  const { signInUser, user } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
    // useEffect(() => {
    //   if (user) {
    //     navigate("/");
    //   }
    // }, [user]);
  const {
    control,
    handleSubmit,
    reset,
    formState: { isSubmitting },
  } = useForm();

  const onSubmit = async (data) => {
    try {
      console.log("Form Submitted:", data);
      await signInUser(data.email, data.password);
      reset();
      toast.success("login successfully!");
      navigate(location.state ? location.state : "/");
    } catch (error) {
      if (error) return toast.error("should be match before email or password");
    }
  };
  return (
    <div className="space-y-4 max-w-sm mx-auto p-4">
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <Input
          name="email"
          label="Email Address"
          type="email"
          control={control}
          placeholder="Enter your email"
          rules={{
            required: "Email is required",
          }}
        />

        <div className="relative">
          <Input
            name="password"
            label="Password"
            type={visible ? "text" : "password"}
            control={control}
            placeholder="Enter password"
            rules={{
              required: "Password is required",
            }}
          />
          <span
            onClick={() => setVisible(!visible)}
            className="absolute z-10 right-4 top-9 cursor-pointer"
          >
            {visible ? <FaRegEye /> : <FaRegEyeSlash />}
          </span>
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="btn btn-primary w-full text-gray-600 dark:text-gray-300"
        >
          {isSubmitting ? "Submitting..." : "Login"}
        </button>
        <p className="text-center text-sm text-gray-600 dark:text-gray-300">
          Don't have an account?{" "}
          <Link
            state={location.state}
            to="/register"
            className="text-secondary font-semibold"
          >
            Register
          </Link>
        </p>
      </form>
      <SocialLoing />
    </div>
  );
};

export default Login;
