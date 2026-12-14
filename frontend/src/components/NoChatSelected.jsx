import { MessageSquare } from "lucide-react";

const NoChatSelected = () => {
  return (
    <div className="flex flex-1 items-center justify-center p-4 sm:p-6">
      <div className="w-full max-w-md rounded-3xl border border-white/10 bg-white/5 p-6 text-center shadow-2xl sm:p-10">
        {/* Icon Display */}
        <div className="mb-6 flex justify-center sm:mb-8">
          <div className="relative">
            {/* Glow Effect */}
            <div className="absolute inset-0 animate-pulse rounded-3xl bg-violet-500/20 blur-2xl"></div>

            <div className="relative flex h-20 w-20 animate-pulse items-center justify-center rounded-3xl border border-violet-500/30 bg-violet-600/20 shadow-xl sm:h-24 sm:w-24">
              <MessageSquare className="h-10 w-10 text-violet-400 sm:h-12 sm:w-12" />
            </div>
          </div>
        </div>

        {/* Welcome Text */}
        <h2 className="mb-3 text-2xl font-bold text-white sm:mb-4 sm:text-3xl">Welcome to Chatty!</h2>

        <p className="text-base leading-7 text-gray-400 sm:text-lg">
          Select a conversation from the sidebar to start chatting
        </p>

        {/* Decorative Line */}
        <div className="mt-6 flex justify-center sm:mt-8">
          <div className="h-1 w-20 rounded-full bg-gradient-to-r from-violet-500 to-fuchsia-500"></div>
        </div>
      </div>
    </div>
  );
};

export default NoChatSelected;