import { useChatStore } from "../store/useChatStore.js";
import { useEffect, useRef } from "react";

import ChatHeader from "./ChatHeader.jsx";
import MessageInput from "./MessageInput.jsx";
import MessageSkeleton from "./skeletons/MessageSkeleton.jsx";
import { useAuthStore } from "../store/useAuthStore.js";
import { formatMessageTime } from "../lib/utils.js";

const ChatContainer = () => {
  const {
    messages,
    getMessages,
    isMessagesLoading,
    selectedUser,
    subscribeToMessages,
    unsubscribeFromMessages,
  } = useChatStore();
  const { authUser } = useAuthStore();
  const messageEndRef = useRef(null);

  useEffect(() => {
    getMessages(selectedUser._id);

    subscribeToMessages();

    return () => unsubscribeFromMessages();
  }, [selectedUser._id, getMessages, subscribeToMessages, unsubscribeFromMessages]);

  useEffect(() => {
    if (messageEndRef.current && messages) {
      messageEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages]);

  if (isMessagesLoading) {
    return (
      <div className="flex h-full min-w-0 flex-1 flex-col overflow-hidden bg-slate-950/10">
        <ChatHeader />
        <MessageSkeleton />
        <MessageInput />
      </div>
    );
  }

  return (
    <div className="flex h-full min-w-0 flex-1 flex-col overflow-hidden bg-slate-950/10">
      <ChatHeader />

      <div className="flex-1 space-y-4 overflow-y-auto overflow-x-hidden p-3 sm:p-4">
        {messages.map((message) => (
          <div
            key={message._id}
            className={`chat ${message.senderId === authUser._id ? "chat-end" : "chat-start"}`}
          >
            <div className="chat-image avatar">
              <div className="size-9 rounded-full border border-white/10 sm:size-10">
                <img
                  src={
                    message.senderId === authUser._id
                      ? authUser.profilePic || "https://i.pravatar.cc/300"
                      : selectedUser.profilePic || "https://i.pravatar.cc/300"
                  }
                  alt="profile pic"
                  className="object-cover"
                />
              </div>
            </div>
            <div className="chat-header mb-1">
              <time className="ml-1 text-[11px] opacity-60 sm:text-xs">
                {formatMessageTime(message.createdAt)}
              </time>
            </div>
            <div className="chat-bubble flex max-w-[85%] flex-col break-words whitespace-pre-wrap sm:max-w-[70%]">
              {message.image && (
                <img
                  src={message.image}
                  alt="Attachment"
                  className="mb-2 h-auto max-h-72 w-full max-w-[240px] rounded-md object-cover sm:max-w-[280px]"
                />
              )}
              {message.text && <p className="break-words">{message.text}</p>}
            </div>
          </div>
        ))}
        <div ref={messageEndRef} />
      </div>

      <MessageInput />
    </div>
  );
};
export default ChatContainer;