import { useForm } from "react-hook-form";
import ReusableInput from "./ReusableInput";
import ReusableSelect from "./ReusableSelect";
import ReusableTextarea from "./ReusableTextarea";
import { Button2 } from "../../../components/ButtonComponent";
import Container from "../Container";
import { ImSpinner11 } from "react-icons/im";
import { useLoaderData, useNavigate } from "react-router";
import { useEffect, useMemo } from "react";
import Swal from "sweetalert2";
import useSendParcel from "../../../hooks/useSendParcel";
import useAuth from "../../../hooks/useAuth";
const SendParcelForm = () => {
  const navigate = useNavigate()
  const [mutateAsync] = useSendParcel();
  const { user } = useAuth();
  const {
    control,
    handleSubmit,
    register,
    watch,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: {
      senderEmail: user?.email || "",
      senderName: user?.displayName || "",
    },
  });
  const { data } = useLoaderData();
  const regionList = useMemo(
    () => [...new Set(data.map((item) => item.region))],
    [data]
  );
  // Reusable function
  const getDistricts = (region) => {
    if (!region) return [];
    return data
      .filter((item) => item.region === region)
      .map((item) => item.district);
  };

  const senderRegion = watch("senderRegion");
  const receiverRegion = watch("receiverRegion");

  const senderDistricts = useMemo(
    () => getDistricts(senderRegion),
    [senderRegion, data]
  );

  const receiverDistricts = useMemo(
    () => getDistricts(receiverRegion),
    [receiverRegion, data]
  );

  // Optional reset district when region changes
  useEffect(() => setValue("senderDistrict", ""), [senderRegion]);
  useEffect(() => setValue("receiverDistrict", ""), [receiverRegion]);
  const onSubmit = async (data) => {
    // // Fake delay to show loading state
    // return new Promise((resolve) => setTimeout(() => resolve(), 2000));
    console.log("SendParcelForm ----->", data);
    const isSameDistrict = data.senderDistrict === data.receiverDistrict;
    const isDocument = data.parcelType === "Document";
    const parcelWeight = parseFloat(data.parcelWeight);
    let cost = 0;
    if (isDocument) {
      cost = isSameDistrict ? 60 : 80;
    } else {
      if (parcelWeight < 3) {
        cost = isSameDistrict ? 110 : 150;
      } else {
        const minCharge = isSameDistrict ? 110 : 150;
        const extraWeight = parcelWeight - 3;
        const extraCharge = isSameDistrict
          ? extraWeight * 40
          : extraWeight * 40 + 40;
        cost = minCharge + extraCharge;
      }
    }
    data.cost = cost
    Swal.fire({
      title: "Agree with the cost?",
      text: `You will be charged (${cost}) taka`,
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Confirm and Continue Payment!",
    }).then(async (result) => {
      if (result.isConfirmed) {
        await mutateAsync(data);
        navigate("/dashboard/my-parcels")
      }
    });
  };

  return (
    <Container className="max-w-4xl mx-auto space-y-6">
      <div className="space-y-3">
        <h2 className="text-3xl font-bold">Send a Parcel</h2>
        <p className="text-gray-600 text-xl">Enter your parcel details</p>
      </div>
      <hr className="text-gray-300" />
      <div>
        <div className="flex gap-8">
          <label className="flex gap-2">
            <input
              type="radio"
              value="Document"
              className="custom-radio"
              {...register("parcelType", { required: "Select a parcel type" })}
            />{" "}
            Document
          </label>

          <label className="flex gap-2">
            <input
              type="radio"
              value="Not-Document"
              className="custom-radio"
              {...register("parcelType", { required: "Select a parcel type" })}
            />
            Not-Document
          </label>
        </div>

        {errors.parcelType && (
          <p className="text-red-600 text-sm mt-1">
            {errors.parcelType.message}
          </p>
        )}
      </div>

      {/* Section One */}
      <div className="grid md:grid-cols-2 gap-8">
        <ReusableInput
          name="parcelName"
          label="Parcel Name"
          control={control}
          placeholder="Enter parcel name"
          rules={{ required: "Parcel name is required" }}
        />

        <ReusableInput
          name="parcelWeight"
          label="Parcel Weight (KG)"
          type="number"
          control={control}
          placeholder="Weight in KG"
          rules={{ required: "Parcel weight is required" }}
        />
      </div>
      <hr className="text-gray-300" />

      <p className="font-semibold text-lg">
        Sender Details and Receiver Details
      </p>

      <div className="grid md:grid-cols-2 gap-8">
        <ReusableInput
          readOnly={true}
          name="senderName"
          label="Sender Name"
          control={control}
          placeholder="Sender full name"
          rules={{ required: "Sender name is required" }}
        />

        <ReusableInput
          name="receiverName"
          label="Receiver Name"
          control={control}
          placeholder="Receiver full name"
          rules={{ required: "Receiver name is required" }}
        />

        <ReusableInput
          readOnly={true}
          name="senderEmail"
          label="Sender Email"
          control={control}
          placeholder="Sender Email"
          rules={{ required: "Sender Email is required" }}
        />

        <ReusableInput
          name="receiverEmail"
          label="Receiver Email"
          control={control}
          placeholder="Receiver email"
          rules={{ required: "Receiver Email is required" }}
        />

        <ReusableInput
          name="senderAddress"
          label="Sender Address"
          control={control}
          placeholder="Enter sender address"
          rules={{ required: "Sender address is required" }}
        />

        <ReusableInput
          name="receiverAddress"
          label="Receiver Address"
          control={control}
          placeholder="Enter receiver address"
          rules={{ required: "Receiver address is required" }}
        />

        <ReusableSelect
          name="senderRegion"
          label="Sender Region"
          control={control}
          options={regionList}
          placeholder="Select a region"
          rules={{ required: "Select a region" }}
        />

        <ReusableSelect
          name="receiverRegion"
          label="Receiver Region"
          control={control}
          options={regionList}
          placeholder="Select a region"
          rules={{ required: "Select a region" }}
        />
        <ReusableSelect
          name="senderDistrict"
          label="Sender District"
          control={control}
          options={senderDistricts}
          placeholder="Select a district"
          rules={{ required: "Select a district" }}
        />
        <ReusableSelect
          name="receiverDistrict"
          label="Receiver District"
          control={control}
          options={receiverDistricts}
          placeholder="Select a district"
          rules={{ required: "Select a district" }}
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <ReusableTextarea
          name="pickupInstruction"
          label="Pickup Instruction"
          control={control}
          placeholder="Write pickup instructions..."
          rules={{ required: "Pickup instruction is required" }}
        />

        <ReusableTextarea
          name="deliveryInstruction"
          label="Delivery Instruction"
          control={control}
          placeholder="Write delivery instructions..."
          rules={{ required: "Delivery instruction is required" }}
        />
      </div>

      {/* Submit Button */}
      <div className="space-y-6">
        <p>* PickUp Time 4pm-7pm Approx.</p>
        <Button2
          disabled={isSubmitting}
          onClick={handleSubmit(onSubmit)}
          className="btn-primary w-full md:w-fit text-black/70"
        >
          {isSubmitting ? (
            <>
              <span>Processing</span>
              <ImSpinner11 className="animate-spin mx-auto" />{" "}
            </>
          ) : (
            "Proceed to Confirm Booking"
          )}
        </Button2>
      </div>
    </Container>
  );
};

export default SendParcelForm;
