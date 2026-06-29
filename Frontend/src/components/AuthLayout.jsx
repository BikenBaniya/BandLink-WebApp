import logo from "../assets/logo.png";
import loginImage from "../assets/login.png";

function AuthLayout({ title, subtitle, children }) {
  return (
    <div className="min-h-screen bg-[#0B1120] flex items-center justify-center px-6 py-8">

      <div className="w-full max-w-7xl bg-[#151B2F] rounded-3xl overflow-hidden shadow-[0_0_60px_rgba(0,0,0,0.45)] grid lg:grid-cols-2">

        {/* LEFT IMAGE */}

        <div className="hidden lg:block relative overflow-hidden">

          <img
            src={loginImage}
            alt="BandLink Login"
            className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
          />

          {/* Overlay */}

          <div className="absolute inset-0 bg-gradient-to-r from-black/20 to-black/5"></div>

          {/* Purple Divider */}

          <div className="absolute right-0 top-0 w-[2px] h-full bg-[#7C3AED]/40"></div>

        </div>

        {/* RIGHT */}

        <div className="bg-[#151B2F] flex flex-col justify-center px-16 py-16">

          <img
            src={logo}
            alt="BandLink"
            className="w-56 mb-8"
          />

          <h1 className="text-5xl font-bold text-white">
            {title}
          </h1>

          <div className="w-16 h-1 rounded-full bg-[#7C3AED] mt-4 mb-6"></div>

          <p className="text-gray-400 text-lg leading-8 mb-10">
            {subtitle}
          </p>

          {children}

        </div>

      </div>

    </div>
  );
}

export default AuthLayout;