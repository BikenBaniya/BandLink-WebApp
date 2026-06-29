import Navbar from "./Navbar";
import Footer from "./Footer";

function Layout({ children }) {
  return (
    <div className="min-h-screen bg-[#0F172A] text-white">

      <Navbar />

      <main>
        {children}
      </main>

      <Footer />

    </div>
  );
}

export default Layout;