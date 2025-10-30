import { useState } from "react";
import {
  Search,
  Send,
  Paperclip,
  Smile,
  Phone,
  Video,
  MoreVertical,
  ArrowLeft,
} from "lucide-react";
import { SAMPLE_CONVERSATIONS, SAMPLE_USERS } from "../../shared/mockData";

export default function Messages() {
  const [selectedConversation, setSelectedConversation] = useState<
    string | null
  >(null);
  const [messageInput, setMessageInput] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const currentUser = SAMPLE_USERS.current_user;
  const conversation = selectedConversation
    ? SAMPLE_CONVERSATIONS.find((c) => c.id === selectedConversation)
    : null;

  const handleSendMessage = () => {
    if (messageInput.trim() && conversation) {
      const newMessage = {
        id: `msg_${Date.now()}`,
        senderId: currentUser.id,
        receiverId: conversation.participantId,
        content: messageInput,
        timestamp: new Date().toISOString(),
        read: false,
      };
      conversation.messages.push(newMessage);
      setMessageInput("");
    }
  };

  const filteredConversations = SAMPLE_CONVERSATIONS.filter((conv) =>
    conv.participant.fullName.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  return (
    <div className="flex h-screen bg-slate-50 dark:bg-slate-950">
      {/* Conversations List */}
      <div
        className={`w-full md:w-96 bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 flex flex-col ${selectedConversation ? "hidden md:flex" : "flex"
          }`}
      >
        {/* Header */}
        <div className="p-6 border-b border-slate-200 dark:border-slate-800">
          <h2 className="text-2xl font-bold mb-4">Messages</h2>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Search conversations..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-slate-100 dark:bg-slate-800 rounded-full border-0 focus:ring-2 focus:ring-primary outline-none"
            />
          </div>
        </div>

        {/* Conversations */}
        <div className="flex-1 overflow-y-auto">
          {filteredConversations.map((conv) => (
            <button
              key={conv.id}
              onClick={() => setSelectedConversation(conv.id)}
              className={`w-full p-4 border-b border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800 transition text-left ${selectedConversation === conv.id
                ? "bg-primary/10 border-l-4 border-l-primary"
                : ""
                }`}
            >
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center text-white font-bold flex-shrink-0">
                  {conv.participant.avatar}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2">
                    <h4 className="font-semibold truncate">
                      {conv.participant.fullName}
                    </h4>
                    {conv.unreadCount > 0 && (
                      <span className="w-6 h-6 bg-primary text-white rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0">
                        {conv.unreadCount}
                      </span>
                    )}
                  </div>
                  <p className="text-sm text-slate-600 dark:text-slate-400 truncate">
                    {conv.lastMessage}
                  </p>
                  <p className="text-xs text-slate-500 mt-1">
                    {new Date(conv.lastMessageTime).toLocaleTimeString([], {
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                  </p>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Chat Area */}
      {conversation ? (
        <div className="flex-1 flex flex-col bg-white dark:bg-slate-900">
          {/* Chat Header */}
          <div className="p-6 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <button
                onClick={() => setSelectedConversation(null)}
                className="md:hidden p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg"
              >
                <ArrowLeft size={20} />
              </button>
              <div className="w-12 h-12 bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center text-white font-bold">
                {conversation.participant.avatar}
              </div>
              <div>
                <h3 className="font-semibold">
                  {conversation.participant.fullName}
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-400">
                  {conversation.participant.role === "mentor"
                    ? "Mentor"
                    : "Learner"}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition">
                <Phone
                  size={20}
                  className="text-slate-700 dark:text-slate-300"
                />
              </button>
              <button className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition">
                <Video
                  size={20}
                  className="text-slate-700 dark:text-slate-300"
                />
              </button>
              <button className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition">
                <MoreVertical
                  size={20}
                  className="text-slate-700 dark:text-slate-300"
                />
              </button>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-6 space-y-4">
            {conversation.messages.map((message, idx) => {
              const isOwnMessage = message.senderId === currentUser.id;
              return (
                <div
                  key={message.id}
                  className={`flex ${isOwnMessage ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-xs lg:max-w-md px-4 py-3 rounded-lg ${isOwnMessage
                      ? "bg-gradient-to-r from-primary to-secondary text-white"
                      : "bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white"
                      }`}
                  >
                    <p className="break-words">{message.content}</p>
                    <p
                      className={`text-xs mt-1 ${isOwnMessage
                        ? "text-white/70"
                        : "text-slate-600 dark:text-slate-400"
                        }`}
                    >
                      {new Date(message.timestamp).toLocaleTimeString([], {
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Message Input */}
          <div className="p-6 border-t border-slate-200 dark:border-slate-800">
            <div className="flex items-end gap-4">
              <div className="flex gap-2">
                <button className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition">
                  <Paperclip
                    size={20}
                    className="text-slate-600 dark:text-slate-400"
                  />
                </button>
                <button className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition">
                  <Smile
                    size={20}
                    className="text-slate-600 dark:text-slate-400"
                  />
                </button>
              </div>
              <input
                type="text"
                value={messageInput}
                onChange={(e) => setMessageInput(e.target.value)}
                onKeyPress={(e) => {
                  if (e.key === "Enter" && !e.shiftKey) {
                    e.preventDefault();
                    handleSendMessage();
                  }
                }}
                placeholder="Type a message..."
                className="flex-1 px-4 py-3 bg-slate-100 dark:bg-slate-800 rounded-full border-0 focus:ring-2 focus:ring-primary outline-none"
              />
              <button
                onClick={handleSendMessage}
                className="p-3 bg-gradient-to-r from-primary to-secondary text-white rounded-full hover:shadow-lg hover:shadow-primary/50 transition flex-shrink-0"
              >
                <Send size={20} />
              </button>
            </div>
          </div>
        </div>
      ) : (
        <div className="hidden md:flex flex-1 items-center justify-center bg-gradient-to-br from-slate-50 to-white dark:from-slate-900 dark:to-slate-950">
          <div className="text-center">
            <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
              <Mail size={40} className="text-primary" />
            </div>
            <h3 className="text-2xl font-bold mb-2">
              No Conversation Selected
            </h3>
            <p className="text-slate-600 dark:text-slate-400">
              Select a conversation from the list to start messaging
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

const Mail = Search;
