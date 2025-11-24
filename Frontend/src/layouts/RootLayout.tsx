import { Outlet, useLocation } from "react-router";
import { ToastContainer } from "react-toastify";
import { AuthProvider, UserProvider, useAuth } from "@/context";
import VolunteerInfoBox from "@/components/UI/VolunteerInfoBox";
import Sidebar from "@/components/UI/Navbar";


const RootLayout = () => {
  return (
    <AuthProvider>
      <UserProvider>
        <LayoutContent />
      </UserProvider>
    </AuthProvider>
  );
};

const LayoutContent = () => {
  const location = useLocation();
  const isHome = location.pathname === "/";

  const { user } = useAuth();
  const role = Array.isArray(user?.roles) ? user!.roles[0] : undefined;
  const isHost = role === "host";

  return (
    <>

  <div className="flex h-screen overflow-hidden ">

    <main className="flex-1 overflow-y-auto relative">
      <Sidebar />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {isHome && !isHost && <VolunteerInfoBox />}
      <Outlet />
      </div>

    </main>

        <ToastContainer
          position="bottom-right"
          autoClose={1500}
          theme="colored"
        />
      </div>
    </>
  );
};

export default RootLayout;
