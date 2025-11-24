import React, { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router";
import { useAuth, useUser } from "@/context";
import { Home, MessageSquare, LogIn } from "lucide-react";
import logo from "@/assets/images/chatgpt_image_3._nov._2025__15_34_38-removebg-preview.png";
import avatarPlaceholder from "@/assets/images/avatarPlaceholder.png";
import { getUserDetails } from "@/data";

const Navbar = () => {
  const { signedIn, handleSignOut, user } = useAuth();
  const { allUsers } = useUser();
  const navigate = useNavigate();
  const location = useLocation();

  const [profile, setProfile] = useState<any | null>(null);

  const isActive = (path: string) => location.pathname === path;

  // Profil laden wie im RightPanel
  useEffect(() => {
    if (!user?._id) return;

    (async () => {
      const currProfile = allUsers.find(u => u.userId === user._id) || null;

      try {
        const data = await fetchUserProfile(user._id);
        const userInfo = data?.userProfiles?.[0] || currProfile;
        if (userInfo) setProfile(userInfo);
      } catch (err) {
        console.error("Failed to load profile", err);
      }
    })();
  }, [user?._id, allUsers]);

  const fetchUserProfile = async (userId: string) => {
    return await getUserDetails(userId);
  };

  const profilePicture = profile?.pictureURL || avatarPlaceholder;

  const goToProfile = () => {
    const role = Array.isArray(user?.roles) ? user.roles[0] : undefined;
    if (role === "host") navigate("/hostAccount");
    else navigate("/volunteerAccount");
  };

  return (
    <aside
      className="
        absolute top-0 left-0 w-full
        h-14 sm:h-16
        bg-white/60
        border-b border-white/20
        shadow-[0_2px_20px_rgba(0,0,0,0.15)]
        flex items-center justify-between
        px-3 sm:px-4
        z-50
        backdrop-blur-xl
      "
    >
      
      {/* Logo */}
      <Link to="/" className="flex items-center">
        <img
          src={logo}
          alt="TravelMe Logo"
          className="h-12 sm:h-14 md:h-18 w-auto cursor-pointer hover:opacity-90 transition"
        />
      </Link>

      {/* Navigation */}
      <nav className="flex items-center gap-3 sm:gap-6">
        <SidebarLink
          to="/"
          icon={<Home className="w-5 h-5" />}
          active={isActive("/")}
          label="Home"
        />
        {signedIn && (
          <SidebarLink
            to="/chat"
            icon={<MessageSquare className="w-5 h-5" />}
            active={isActive("/chat")}
            label="Chat"
          />
        )}
      </nav>

      {/* Right: Profile / Logout / Login */}
      <div className="flex items-center gap-2 sm:gap-4 h-full">
        {signedIn ? (
          <>
            {/* Profilbild Button */}
            <div className="relative group flex items-center">
              <button
                onClick={goToProfile}
                className="
                  w-9 h-9 sm:w-10 sm:h-10 md:w-11 md:h-11
                  rounded-full
                  border border-gray-200
                  overflow-hidden
                  transition-colors duration-200
                  hover:ring-2 hover:ring-blue-400
                  focus:outline-none
                "
              >
                <img
                  src={profilePicture as string}
                  alt="Profile"
                  className="w-full h-full object-cover"
                />
              </button>
              <span
                className="
                  absolute left-1/2 -translate-x-1/2 top-12
                  bg-gray-800 text-white text-xs rounded-md px-2 py-1
                  opacity-0 group-hover:opacity-100
                  pointer-events-none whitespace-nowrap
                  transition-opacity duration-200
                  hidden md:block
                "
              >
                Profile
              </span>
            </div>

            {/* Logout Button als rundes Icon */}
            <button
              onClick={() => {
                handleSignOut();
                navigate("/login");
              }}
              className="
                w-9 h-9 sm:w-10 sm:h-10 md:w-11 md:h-11
                rounded-full
                bg-red-500
                flex items-center justify-center
                text-white
                transition-colors duration-200
                hover:bg-red-600
                focus:outline-none focus:ring-2 focus:ring-red-400
              "
            >
              <LogIn className="w-5 h-5" />
            </button>
          </>
        ) : (
          <SidebarLink
            to="/login"
            icon={<LogIn className="w-5 h-5" />}
            active={isActive("/login")}
            label="Login"
          />
        )}
      </div>
    </aside>
  );
};

export default Navbar;

type SidebarLinkProps = {
  to: string;
  icon: React.ReactNode;
  label: string;
  active?: boolean;
  onClick?: () => void;
};

const SidebarLink = ({ to, icon, label, active, onClick }: SidebarLinkProps) => (
  <div className="relative group flex items-center">
    <Link
      to={to}
      onClick={onClick}
      className={`
        flex items-center justify-center
        w-10 h-10 rounded-xl
        transition-colors duration-200
        ${active
          ? "bg-gray-200 text-blue-400"
          : "hover:bg-gray-200 text-blue-400"}
      `}
    >
      {icon}
    </Link>
    {/* Tooltip */}
    <span
      className="
        absolute left-1/2 -translate-x-1/2 top-12
        bg-gray-800 text-white text-xs rounded-md px-2 py-1
        opacity-0 group-hover:opacity-100
        pointer-events-none whitespace-nowrap
        transition-opacity duration-200
        hidden md:block
      "
    >
      {label}
    </span>
  </div>
);
