import { useEffect, useState } from "react";
import { useChatStore } from "../store/useChatStore.js";
import { useAuthStore } from "../store/useAuthStore.js";
import SidebarSkeletons from "./skeletons/SidebarSkeletons.jsx";
import { Users } from "lucide-react";

const Sidebar = () => {
  const { getUsers, users, selectedUser, setSelectedUser, isUsersLoading } =
    useChatStore();

  const { onlineUsers } = useAuthStore();
  const [showOnlineOnly, setShowOnlineOnly] = useState(false);

  const filteredUsers = showOnlineOnly
    ? users.filter((user) => onlineUsers.includes(user._id))
    : users;

  useEffect(() => {
    getUsers();
  }, [getUsers]);

  if (isUsersLoading) return <SidebarSkeletons />;

  return (
    <aside className="flex h-full w-full min-w-0 flex-col border-r border-white/10 bg-slate-950/40 backdrop-blur-xl transition-all duration-300">
      {/* Header */}
      <div className="border-b border-white/10 p-4 sm:p-5">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-violet-500/30 bg-violet-600/20">
            <Users className="h-6 w-6 text-violet-400" />
          </div>

          <div className="min-w-0">
            <h2 className="text-lg font-bold text-white">Contacts</h2>
            <p className="text-xs text-gray-400 sm:hidden">Pick a chat to start messaging</p>
          </div>
        </div>

        {/* Online Filter */}
        <div className="mt-4 flex items-center gap-3 sm:mt-5">
          <label className="flex cursor-pointer items-center gap-3">
            <input
              type="checkbox"
              checked={showOnlineOnly}
              onChange={(e) => setShowOnlineOnly(e.target.checked)}
              className="h-4 w-4 rounded border-gray-600 bg-slate-800 text-violet-500 focus:ring-violet-500"
            />

            <span className="text-sm text-gray-300">Show online only</span>
          </label>
        </div>
      </div>

      {/* Users */}
      <div className="flex-1 space-y-2 overflow-y-auto p-2 sm:p-3">
        {filteredUsers.map((user) => (
          <button
            key={user._id}
            onClick={() => setSelectedUser(user)}
            className={`flex w-full items-center gap-3 rounded-2xl p-3 text-left transition-all duration-300
              ${
                selectedUser?._id === user._id
                  ? "border border-violet-500/40 bg-violet-600/20 shadow-lg shadow-violet-900/20"
                  : "hover:bg-slate-800/60"
              }`}
          >
            {/* Avatar */}
            <div className="relative shrink-0">
              <img
                src={user.profilePic || "https://i.pravatar.cc/300"}
                alt={user.fullName}
                className="h-11 w-11 rounded-full border-2 border-slate-700 object-cover sm:h-12 sm:w-12"
              />

              {onlineUsers.includes(user._id) && (
                <span className="absolute bottom-0 right-0 h-3.5 w-3.5 rounded-full border-2 border-slate-900 bg-green-500" />
              )}
            </div>

            {/* User Info */}
            <div className="min-w-0 flex-1">
              <h3 className="truncate font-semibold text-white">{user.fullName}</h3>
              <div className="text-sm text-zinc-400">
                {onlineUsers.includes(user._id) ? "Online" : "Offline"}
              </div>
            </div>
          </button>
        ))}

        {filteredUsers.length === 0 && (
          <div className="py-6 text-center text-zinc-500">
            {showOnlineOnly ? "No online users" : "No other users yet. Share the app to add contacts!"}
          </div>
        )}
      </div>
    </aside>
  );
};

export default Sidebar;