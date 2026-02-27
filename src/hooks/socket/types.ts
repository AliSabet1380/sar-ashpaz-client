import type { Socket } from "socket.io-client";

export type SocketConnectionType = "broadcast" | "direct" | "room";

export interface SocketHandshake {
  userId?: string;
  token?: string;
  roomId?: string;
  [key: string]: unknown;
}

export interface SocketConfig {
  url?: string;
  connectionType?: SocketConnectionType;
  handshake?: SocketHandshake;
  autoConnect?: boolean;
  reconnection?: boolean;
  reconnectionAttempts?: number;
  reconnectionDelay?: number;
  reconnectionDelayMax?: number;
  timeout?: number;
  transports?: ("websocket" | "polling")[];
  query?: Record<string, string>;
  auth?: Record<string, unknown>;
  [key: string]: unknown;
}

export interface UseSocketReturn {
  socket: Socket | null;
  connected: boolean;
  connecting: boolean;
  error: Error | null;
  on: <T = unknown>(event: string, callback: (data: T) => void) => () => void;
  emit: <T = unknown>(event: string, data?: T) => void;
  connect: () => void;
  disconnect: () => void;
}
