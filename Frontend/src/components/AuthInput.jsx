function AuthInput({
  label,
  type = "text",
  placeholder,
  value,
  onChange,
  name,
}) {
  return (
    <div className="mb-7">

      <label className="block text-gray-300 font-medium mb-3">
        {label}
      </label>

      <input
        type={type}
        name={name}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        className="
          w-full
          bg-[#0F172A]
          border
          border-[#2B314A]
          rounded-xl
          px-5
          py-4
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

    </div>
  );
}

export default AuthInput;