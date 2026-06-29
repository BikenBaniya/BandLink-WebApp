import { useState } from "react";

function PasswordInput({
  label,
  value,
  onChange,
  name,
  placeholder,
}) {

  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="mb-7">

      <label className="block text-gray-300 font-medium mb-3">
        {label}
      </label>

      <div className="relative">

        <input
          type={showPassword ? "text" : "password"}
          name={name}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          className="
            w-full
            bg-[#0F172A]
            border
            border-[#2B314A]
            rounded-xl
            px-5
            py-4
            pr-24
            text-white
            placeholder:text-gray-500
            transition-all
            duration-300
            focus:outline-none
            focus:border-[#7C3AED]
            focus:ring-2
            focus:ring-[#7C3AED]/30
          "
        />

        <button
          type="button"
          onClick={() => setShowPassword(!showPassword)}
          className="
            absolute
            right-5
            top-1/2
            -translate-y-1/2
            text-sm
            font-medium
            text-gray-400
            hover:text-[#A855F7]
            transition
          "
        >
          {showPassword ? "Hide" : "Show"}
        </button>

      </div>

    </div>
  );
}

export default PasswordInput;