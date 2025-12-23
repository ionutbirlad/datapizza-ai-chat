import { type ReactNode, useState, useEffect, createContext, useContext } from 'react';

import { type Chat } from '../types/chat';

import { chatsApi } from '../api/chatsApi';
interface ChatContextValue {
  chatList: Chat[] | null;
  activeChat: Chat | null;
  isLoading: boolean;
  error: string | null;
  setActiveChat: (_chat: Chat) => void;
  initializeNewChat: (_query: string) => Chat;
  refreshChats: () => Promise<void>;
}

const ChatContext = createContext<ChatContextValue | undefined>(undefined);

export function ChatProvider({ children }: { children: ReactNode }) {
  const [chatList, setChatList] = useState<Chat[] | null>(null);
  const [activeChat, setActiveChat] = useState<Chat | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchChats = async (opts?: { preserveActive?: boolean }) => {
    setIsLoading(true);

    try {
      const res = await chatsApi.getChatList();

      if (!res.ok) {
        setError('Errore durante il caricamento dei dati');
        setIsLoading(false);
        return;
      }

      setChatList(res.data);

      // ✅ non resettare l'activeChat durante un refresh post-stream
      const preserve = opts?.preserveActive ?? true;

      if (!res.data.length) return;

      if (!preserve) {
        setActiveChat(res.data[0]);
      } else {
        setActiveChat(res.data[res.data.length - 1]);
      }

      setIsLoading(false);
    } catch (err) {
      setIsLoading(false);
      throw new Error(`Failed to load data: ${err}`);
    }
  };

  useEffect(() => {
    let ignore = false;

    (async () => {
      if (ignore) return;
      await fetchChats({ preserveActive: true });
    })();

    return () => {
      ignore = true;
    };
  }, []);

  const initializeNewChat = (query: string) => {
    const temporaryChat = {
      id: `temp-${crypto.randomUUID()}`,
      response: '',
      query,
    } as Chat;

    setChatList((prev) => [...(prev ?? []), temporaryChat]);
    setActiveChat(temporaryChat);

    return temporaryChat;
  };

  const refreshChats = () => fetchChats({ preserveActive: true });

  return (
    <ChatContext.Provider
      value={{
        chatList,
        activeChat,
        isLoading,
        error,
        setActiveChat,
        initializeNewChat,
        refreshChats,
      }}
    >
      {children}
    </ChatContext.Provider>
  );
}

export function useChat() {
  const context = useContext(ChatContext);
  if (!context) throw new Error('useChat must be used within ChatContext');
  return context;
}
