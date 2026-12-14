import Sidebar from "../components/Sidebar.jsx";
import { useChatStore } from "../store/useChatStore";
import NoChatSelected from "../components/NoChatSelected";
import ChatContainer from "../components/ChatContainer";

const Home = () => {
  const { selectedUser } = useChatStore();

  return (
    <div className="min-h-[100dvh] bg-gradient-to-br from-slate-950 via-slate-900 to-black px-2 pb-3 pt-[4.5rem] sm:px-4 sm:pb-4 sm:pt-20">
      <div className="mx-auto flex h-[calc(100dvh-5.25rem)] max-w-7xl items-stretch justify-center sm:h-[calc(100dvh-6rem)]">
        <div className="flex h-full w-full overflow-hidden rounded-2xl border border-white/10 bg-white/5 shadow-[0_20px_60px_rgba(0,0,0,0.45)] backdrop-blur-xl sm:rounded-3xl">
          <div className="flex h-full w-full min-w-0">
            <div className={`${selectedUser ? "hidden md:flex" : "flex"} h-full w-full min-w-0 md:w-80 md:shrink-0`}>
              <Sidebar />
            </div>

            <div className={`${!selectedUser ? "hidden md:flex" : "flex"} h-full min-w-0 flex-1`}>
              {!selectedUser ? <NoChatSelected /> : <ChatContainer />}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;