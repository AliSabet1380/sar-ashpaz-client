"use client";

import { io, type Socket } from "socket.io-client";
import { useEffect, useRef, useState, useCallback } from "react";

import type { SocketConfig, UseSocketReturn } from "@/hooks/socket/types";

import { SOCKET_URL } from "@/constants";

export const useSocket = (config?: SocketConfig): UseSocketReturn => {
  const [socket, setSocket] = useState<Socket | null>(null);
  const [connected, setConnected] = useState(false);
  const [connecting, setConnecting] = useState(false);
  const [error, setError] = useState<Error | null>(null);
  const socketRef = useRef<Socket | null>(null);
  const eventHandlersRef = useRef<Map<string, Set<(data: unknown) => void>>>(
    new Map()
  );

  const getSocketUrl = useCallback((): string => {
    return config?.url || SOCKET_URL!;
  }, [config?.url]);

  const buildSocketOptions = useCallback(() => {
    const url = getSocketUrl();
    const connectionType = config?.connectionType || "broadcast";

    const baseOptions: Record<string, unknown> = {
      reconnection: config?.reconnection ?? true,
      reconnectionAttempts: config?.reconnectionAttempts ?? 5,
      reconnectionDelay: config?.reconnectionDelay ?? 1000,
      reconnectionDelayMax: config?.reconnectionDelayMax ?? 5000,
      timeout: config?.timeout ?? 20000,
      transports: config?.transports ?? ["websocket", "polling"],
      autoConnect: config?.autoConnect ?? true,
    };

    const handshake = config?.handshake || {};
    const query = { ...(config?.query || {}) };
    const auth = { ...(config?.auth || {}) };

    if (connectionType === "room" && handshake.roomId) {
      query.roomId = String(handshake.roomId);
    }

    if (connectionType === "direct" && handshake.userId) {
      query.targetUserId = String(handshake.userId);
    }

    if (handshake.userId) {
      query.userId = String(handshake.userId);
    }

    if (handshake.token) {
      auth.token = handshake.token;
    }

    if (Object.keys(query).length > 0) {
      baseOptions.query = query;
    }

    if (Object.keys(auth).length > 0) {
      baseOptions.auth = auth;
    }

    Object.keys(config || {}).forEach((key) => {
      if (
        ![
          "url",
          "connectionType",
          "handshake",
          "autoConnect",
          "reconnection",
          "reconnectionAttempts",
          "reconnectionDelay",
          "reconnectionDelayMax",
          "timeout",
          "transports",
          "query",
          "auth",
        ].includes(key)
      ) {
        baseOptions[key] = config?.[key];
      }
    });

    return { url, options: baseOptions };
  }, [config, getSocketUrl]);

  const connect = useCallback(() => {
    if (socketRef.current?.connected) {
      return;
    }

    if (socketRef.current) {
      socketRef.current.connect();
      return;
    }

    setConnecting(true);
    setError(null);

    try {
      const { url, options } = buildSocketOptions();
      const newSocket = io(url, options);

      newSocket.on("connect", () => {
        setConnected(true);
        setConnecting(false);
        setError(null);

        const connectionType = config?.connectionType || "broadcast";
        const handshake = config?.handshake || {};

        if (connectionType === "room" && handshake.roomId) {
          newSocket.emit("join_room", { roomId: handshake.roomId });
        }
      });

      newSocket.on("disconnect", (reason) => {
        setConnected(false);
        setConnecting(false);
        if (reason === "io server disconnect") {
          newSocket.connect();
        }
      });

      newSocket.on("connect_error", (err) => {
        setError(err);
        setConnecting(false);
        setConnected(false);
      });

      newSocket.on("error", (err) => {
        setError(err instanceof Error ? err : new Error(String(err)));
      });

      socketRef.current = newSocket;
      setSocket(newSocket);
    } catch (err) {
      const error = err instanceof Error ? err : new Error(String(err));
      setError(error);
      setConnecting(false);
      setConnected(false);
    }
  }, [config, buildSocketOptions]);

  const disconnect = useCallback(() => {
    if (socketRef.current) {
      socketRef.current.disconnect();
      socketRef.current = null;
      setSocket(null);
      setConnected(false);
      setConnecting(false);
      eventHandlersRef.current.clear();
    }
  }, []);

  const on = useCallback(
    <T = unknown>(event: string, callback: (data: T) => void) => {
      if (!socketRef.current) {
        return () => {};
      }

      const handler = (data: T) => {
        callback(data);
      };

      socketRef.current.on(event, handler);

      if (!eventHandlersRef.current.has(event)) {
        eventHandlersRef.current.set(event, new Set());
      }
      eventHandlersRef.current
        .get(event)
        ?.add(handler as (data: unknown) => void);

      return () => {
        if (socketRef.current) {
          socketRef.current.off(event, handler);
          eventHandlersRef.current
            .get(event)
            ?.delete(handler as (data: unknown) => void);
        }
      };
    },
    []
  );

  const emit = useCallback(<T = unknown>(event: string, data?: T) => {
    if (!socketRef.current?.connected) {
      console.warn("Socket is not connected. Cannot emit event:", event);
      return;
    }

    socketRef.current.emit(event, data);
  }, []);

  useEffect(() => {
    if (config?.autoConnect !== false) {
      const timeoutId = setTimeout(() => {
        connect();
      }, 0);

      return () => {
        clearTimeout(timeoutId);
        disconnect();
      };
    }

    return () => {
      disconnect();
    };
  }, [connect, disconnect, config?.autoConnect]);

  return {
    socket,
    connected,
    connecting,
    error,
    on,
    emit,
    connect,
    disconnect,
  };
};
