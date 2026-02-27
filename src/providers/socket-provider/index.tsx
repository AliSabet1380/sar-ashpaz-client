"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { useSocket } from "@/hooks/socket/use-socket";

import type { UseSocketReturn } from "@/hooks/socket/types";

import type { SocketProviderProps } from "@/providers/socket-provider/types";

interface SocketContextType {
  socket: UseSocketReturn;
}

const SocketContext = createContext<SocketContextType | null>(null);

export const SocketProvider = ({ children }: SocketProviderProps) => {
  const [token, setToken] = useState<string | null>(null);
  const [userId, setUserId] = useState<string | null>(null);

  useEffect(() => {
    const handler = () => {
      // setToken(""); // Todo!: catch token from cookies and add it here with userId
    };

    window.addEventListener("token-changed", handler);

    return () => {
      window.removeEventListener("token-changed", handler);
    };
  }, []);

  const socket = useSocket({
    connectionType: "broadcast",
    autoConnect: true,
    handshake: {
      token: token || undefined,
      userId: userId || undefined,
    },
  });

  return (
    <SocketContext.Provider value={{ socket }}>
      {children}
    </SocketContext.Provider>
  );
};

export const useSocketContext = () => {
  const context = useContext(SocketContext);
  if (!context) {
    throw new Error("useSocketContext must be used within SocketProvider");
  }
  return context;
};
