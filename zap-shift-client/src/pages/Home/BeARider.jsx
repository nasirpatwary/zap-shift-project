import { useForm } from "react-hook-form";
import Container from "../shared/Container";
import ReusableInput from "../shared/forms/ReusableInput";
import ReusableSelect from "../shared/forms/ReusableSelect";
import { Button2 } from "../../components/ButtonComponent";
import rider from "../../assets/agent-pending.png";
import useAuth from "../../hooks/useAuth";
import { useLoaderData, useNavigate } from "react-router";
import { useEffect, useMemo } from "react";
import { ImSpinner11 } from "react-icons/im";
import usePostRider from "../../hooks/usePostRider";
const BeARider = () => {
  const navigate = useNavigate()
  const {user} = useAuth()
  const {data} = useLoaderData()
  const {mutateAsync} = usePostRider()
  const {
    control,
    handleSubmit,
    watch,
    setValue,
    reset,
    formState: { isSubmitting },
  } = useForm({
    defaultValues: {
      email: user?.email || "",
      name: user?.displayName || "",
    },
  });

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
  
    const riderRegion = watch("region");
  
    const districts = useMemo(
      () => getDistricts(riderRegion),
      [riderRegion, data]
    );
  
    // Optional reset district when region changes
    useEffect(() => setValue("district", ""), [riderRegion]);

  const onSubmit = async (data) => {
    console.log("rider form ----->", data);
    await mutateAsync(data)
    // navigate("/dashboard/approve-riders");
    reset()
  };
  return (
    <Container>
      <div className="lg:flex items-end justify-between mt-12">
        <div className="flex-1 max-w-2xl mx-auto space-y-6">
          <div className="space-y-3">
            <h3 className="text-2xl md:text-4xl font-bold">Be A Rider</h3>
            <p className="max-w-[64ch]">
              Enjoy fast, reliable parcel delivery with real-time tracking and
              zero hassle. From personal packages to business shipments — we
              deliver on time, every time.
            </p>
          </div>
          <hr className="text-gray-300" />
          <div className="space-y-3">
            <p className="text-secondary text-2xl font-semibold">
              Tell us about yourself
            </p>
          </div>
          <div className="md:grid md:grid-cols-2 gap-8 space-y-4 md:space-y-0">
            <ReusableInput
              readOnly={true}
              name="name"
              label="Rider Name"
              control={control}
              placeholder="Your Name"
              rules={{ required: "Sender name is required" }}
            />

            <ReusableInput
              name="address"
              label="Your Address"
              control={control}
              placeholder="Your Address"
              rules={{ required: "Address is required" }}
            />

            <ReusableInput
              readOnly={true}
              name="email"
              label="Your Email"
              control={control}
              placeholder="Your Email"
              rules={{ required: "Email is required" }}
            />
            <ReusableInput
              name="license"
              label="Driving License No"
              control={control}
              placeholder="Driving License No"
              rules={{ required: "Driving License is required" }}
            />
            <ReusableInput
              name="bike"
              label="Bake Brand Model and Year"
              control={control}
              placeholder="Bake Brand Model and Year"
              rules={{ required: "Bake Brand Model is required" }}
            />
            <ReusableInput
              name="registraion"
              label="Bake Registration No"
              control={control}
              placeholder="Bake Registration No"
              rules={{ required: "Bake Registration is required" }}
            />

            <ReusableInput
              name="nid"
              label="NID No"
              control={control}
              placeholder="NID"
              rules={{ required: "NID No is required" }}
            />
            <ReusableInput
              name="contact"
              label="Contact"
              control={control}
              placeholder="Contact"
              rules={{ required: "Contact is required" }}
            />
            <ReusableSelect
              name="region"
              label="Your District"
              control={control}
              options={regionList}
              placeholder="Select a Regoion"
              rules={{ required: "Select a Regoion" }}
            />
            <ReusableSelect
              name="district"
              label="Which wire-house you want to work?"
              control={control}
              options={districts}
              placeholder="Select wire-house"
              rules={{ required: "Select a wire-house" }}
            />
          </div>

          {/* Submit Button */}
          <div className="space-y-6">
            <Button2
              disabled={isSubmitting}
              onClick={handleSubmit(onSubmit)}
              className="btn-primary w-full  text-black/70"
            >
              {isSubmitting ? (
                <span className="flex items-center justify-center gap-4">
                  Processing
                  <ImSpinner11 className="animate-spin mx-auto" />{" "}
                </span>
              ) : (
                "Apply as a Rider"
              )}
            </Button2>
          </div>
        </div>
        <div className="flex items-center justify-center">
          <img src={rider} alt="Rider Man" />
        </div>
      </div>
    </Container>
  );
};

export default BeARider;
