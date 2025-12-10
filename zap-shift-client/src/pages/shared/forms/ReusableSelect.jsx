import { Controller } from "react-hook-form";

const ReusableSelect = ({
  name,
  control,
  label,
  options,
  rules,
  className="",
  placeholder = "Select an option...",
}) => {
  return (
    <div className="flex flex-col gap-1">
      <label className="font-medium">{label}</label>

      <Controller
        name={name}
        control={control}
        rules={rules}
        render={({ field, fieldState: { error } }) => (
          <>
            <select
              {...field}
              value={field.value ?? ""}
              className={`${className} select w-full outline-0 focus:outline focus:outline-primary ${
                error ? "border-red-500" : "border-gray-300"
              }`}
            >
              <option value="">{placeholder}</option>
              {options.map((opt) => (
                <option value={opt} key={opt}>
                  {opt}
                </option>
              ))}
            </select>

            {error && <p className="text-red-600 text-sm">{error.message}</p>}
          </>
        )}
      />
    </div>
  );
};

export default ReusableSelect;
