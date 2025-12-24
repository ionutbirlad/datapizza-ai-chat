import { type ReactNode, useState, useEffect, createContext, useContext } from 'react';

import { type Chat } from '../types/chat';

import { chatsApi } from '../api/chatsApi';
import { useError } from './ErrorProvider/ErrorProvider';

interface ChatContextValue {
  chatList: Chat[] | null;
  activeChat: Chat | null;
  isLoading: boolean;
  error: string | null;
  setActiveChat: (_chat: Chat) => void;
  initializeNewChat: (_query: string) => Chat;
  refreshChats: () => Promise<void>;
  sendMessageStream: (
    _query: string,
    _onDelta: (_delta: string) => void,
    _onError?: (_message: string) => void,
  ) => { controller: AbortController; done: Promise<void> };
}

const ChatContext = createContext<ChatContextValue | undefined>(undefined);

export function ChatProvider({ children }: { children: ReactNode }) {
  const [chatList, setChatList] = useState<Chat[] | null>(null);
  const [activeChat, setActiveChat] = useState<Chat | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const { notifyError } = useError();

  const fetchChats = async (opts?: { preserveActive?: boolean }) => {
    setIsLoading(true);
    setError(null);

    const res = await chatsApi.getChatList();

    if (!res.ok) {
      const shouldBeGlobal = res.kind === 'network' || res.kind === 'abort' || res.status >= 500;

      if (shouldBeGlobal) notifyError(res.errorMessage);
      else setError(res.errorMessage || 'Errore durante il caricamento dei dati');

      setIsLoading(false);
      return;
    }

    setChatList(res.data);

    // do not reset the activeChat during a post-stream refresh
    const preserve = opts?.preserveActive ?? true;

    if (!res.data.length) {
      setActiveChat(null);
      setIsLoading(false);
      return;
    }

    if (!preserve) {
      setActiveChat(res.data[0]);
    } else {
      setActiveChat(res.data[res.data.length - 1]);
    }

    setIsLoading(false);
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

  const sendMessageStream = (
    query: string,
    onDelta: (_delta: string) => void,
    onError?: (_message: string) => void,
  ) => {
    const { controller, done } = chatsApi.sendMessageStream(query, onDelta, (msg) => {
      if (onError) onError(msg);
      else notifyError(msg);
    });

    const wrappedDone = (async () => {
      try {
        await done;
      } catch (e: any) {
        if (e?.name === 'AbortError') return;
        notifyError('Errore durante lo streaming della chat.');
      } finally {
        await refreshChats();
      }
    })();

    return { controller, done: wrappedDone };
  };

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
        sendMessageStream,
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
