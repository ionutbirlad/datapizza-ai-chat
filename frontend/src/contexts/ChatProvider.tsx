import { type ReactNode, useState, useEffect, createContext, useContext } from 'react';

import { type Chat } from '../types/chat';

import { chatsApi } from '../api/chatsApi';

interface ChatContextValue {
  chatList: Chat[] | null;
  activeChat: string | null;
  isLoading: boolean;
  error: string | null;
  setActiveChat: (_chatId: string) => void;
}

const ChatContext = createContext<ChatContextValue | undefined>(undefined);

export function ChatProvider({ children }: { children: ReactNode }) {
  const [chatList, setChatList] = useState<Chat[] | null>(null);
  const [activeChat, setActiveChat] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let ignore = false;

    async function fetchChats() {
      setIsLoading(true);

      try {
        const res = await chatsApi.getChatList();

        if (ignore) return;

        if (!res.ok) {
          setIsLoading(false);
          setError('Errore durante il caricamento dei dati');
          return;
        }

        setChatList(res.data);
        if (res.data.length > 0) {
          setActiveChat(res.data[0].id);
        }

        setIsLoading(false);
      } catch (err) {
        if (ignore) return;
        throw new Error(`Failed to load data: ${err}`);
      }
    }

    fetchChats();

    return () => {
      ignore = true;
    };
  }, []);

  return (
    <ChatContext.Provider value={{ chatList, activeChat, isLoading, error, setActiveChat }}>
      {children}
    </ChatContext.Provider>
  );
}

export function useChat() {
  const context = useContext(ChatContext);
  if (!context) throw new Error('useChat must be used within ChatContext');
  return context;
}
