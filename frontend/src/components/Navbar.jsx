import { Link } from "react-router-dom";
import { useAuthStore } from "../store/useAuthStore";
import { LogOut, MessageSquare, User } from "lucide-react";
import InstallAppButton from "./InstallAppButton";

const Navbar = () => {
  const { logout, authUser } = useAuthStore();

  return (
    <header className="fixed top-0 left-0 z-50 w-full border-b border-white/10 bg-slate-950/80 shadow-lg backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-3 sm:px-6">
        {/* Logo */}
        <Link
          to="/"
          className="group flex min-w-0 items-center gap-2 transition-all duration-300 sm:gap-3"
        >
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl border border-violet-500/30 bg-violet-600/20 transition-all duration-300 group-hover:scale-110 group-hover:bg-violet-500/30 sm:h-11 sm:w-11">
            <MessageSquare className="h-5 w-5 text-violet-400 sm:h-6 sm:w-6" />
          </div>

          <div className="min-w-0">
            <h1 className="truncate text-lg font-bold tracking-wide text-white sm:text-xl">
              Chatty 🐦
            </h1>

            <p className="hidden text-xs text-gray-400 sm:block">
              Connect. Chat. Share.
            </p>
          </div>
        </Link>

        {/* Navigation */}
        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          <InstallAppButton />

          {authUser && (
            <>
              <Link
                to="/profile"
                className="flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900/60 px-3 py-2 text-gray-300 transition-all duration-300 hover:border-violet-500 hover:bg-violet-500/10 hover:text-white sm:px-4"
                aria-label="Profile"
              >
                <User className="h-5 w-5" />
                <span className="hidden font-medium sm:block">Profile</span>
              </Link>

              <button
                onClick={logout}
                className="flex items-center gap-2 rounded-xl border border-red-500/30 bg-red-500/10 px-3 py-2 text-red-400 transition-all duration-300 hover:bg-red-500 hover:text-white sm:px-4"
                aria-label="Logout"
              >
                <LogOut className="h-5 w-5" />
                <span className="hidden font-medium sm:block">Logout</span>
              </button>
            </>
          )}
        </div>
      </div>
    </header>
  );
};

export default Navbar;