import { ArrowLeft, X } from "lucide-react";
import { useChatStore } from "../store/useChatStore";

const ChatHeader = () => {
  const { selectedUser, setSelectedUser } = useChatStore();

  return (
    <div className="border-b border-white/10 bg-slate-950/30 p-3 sm:p-4">
      <div className="flex items-center justify-between gap-3">
        <div className="flex min-w-0 items-center gap-2 sm:gap-3">
          {/* Back button - mobile only */}
          <button
            onClick={() => setSelectedUser(null)}
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg text-gray-200 transition-colors hover:bg-slate-800/60 md:hidden"
            aria-label="Back to contacts"
          >
            <ArrowLeft className="h-5 w-5" />
          </button>

          {/* Avatar */}
          <div className="avatar shrink-0">
            <div className="size-10 rounded-full relative">
              <img
                src={selectedUser.profilePic || "https://i.pravatar.cc/300"}
                alt={selectedUser.fullName}
                className="object-cover"
              />
            </div>
          </div>

          {/* User info */}
          <div className="min-w-0">
            <h3 className="truncate font-medium text-white">{selectedUser.fullName}</h3>
            <p className="text-xs text-gray-400 sm:text-sm">Active chat</p>
          </div>
        </div>

        {/* Close button */}
        <button
          onClick={() => setSelectedUser(null)}
          className="hidden h-10 w-10 shrink-0 items-center justify-center rounded-lg text-gray-300 transition-colors hover:bg-slate-800/60 hover:text-white md:inline-flex"
          aria-label="Close chat"
        >
          <X className="h-5 w-5" />
        </button>
      </div>
    </div>
  );
};
export default ChatHeader;