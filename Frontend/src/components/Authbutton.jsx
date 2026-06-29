function AuthButton({ text, loading }) {
  return (
    <button
      type="submit"
      disabled={loading}
      className="
        w-full
        py-4
        rounded-xl
        font-semibold
        text-lg
        text-white

        bg-gradient-to-r
        from-[#6D28D9]
        via-[#7C3AED]
        to-[#9333EA]

        shadow-lg
        shadow-purple-900/40

        transition-all
        duration-300

        hover:scale-[1.02]
        hover:shadow-purple-700/60

        active:scale-100

        disabled:opacity-60
        disabled:cursor-not-allowed
      "
    >
      {loading ? "Signing In..." : text}
    </button>
  );
}

export default AuthButton;