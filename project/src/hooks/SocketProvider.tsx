import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  ReactNode,
} from "react";
import { io, Socket } from "socket.io-client";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;
const EVENT_NAME = "agents";

// Define the message shape
export interface SocketMessage {
  event?: string;
  agent: string;
  output?: any;
  [key: string]: any;
}

// Define context type
interface SocketContextType {
  socket: Socket | null;
  data: Record<string, any>;
  socketData: SocketMessage[];
  clearSocket: () => void;
  startSocket: () => Promise<void>;
}


// Create context
const SocketContext = createContext<SocketContextType | undefined>(undefined);

// Hook to use context
export const useSocket = (): SocketContextType => {
  const ctx = useContext(SocketContext);
  if (!ctx) {
    throw new Error("useSocket must be used within a SocketProvider");
  }
  return ctx;
};

// Provider props
interface SocketProviderProps {
  children: ReactNode;
}

// 👇 singleton to track the active socket
let activeSocket: Socket | null = null;

export const SocketProvider: React.FC<SocketProviderProps> = ({ children }) => {
  const [socket, setSocket] = useState<Socket | null>(null);
  const [data, setData] = useState<Record<string, any>>({});
  const [socketData, setSocketData] = useState<SocketMessage[]>([]);

  const clearSocket = () => {
    if (activeSocket) {
      console.log("🧹 Disconnecting previous socket:", activeSocket.id);
      activeSocket.disconnect();
      activeSocket = null;
    }
    setSocket(null);
  };

  const startSocket = (): Promise<void> => {
    return new Promise((resolve) => {
      clearSocket();

      // Reset state
      setData({});
      setSocketData([]);

      const newSocket: Socket = io(API_BASE_URL, {
        transports: ["websocket"],
        withCredentials: true,
      });

      activeSocket = newSocket;
      setSocket(newSocket);

      newSocket.on("connect", () => {
        console.log("✅ Socket connected:", newSocket.id);

        newSocket.off(EVENT_NAME);
        newSocket.on(EVENT_NAME, (msg: SocketMessage) => {
          if (msg.agent) {
            console.log(`📨 Received message from event '${EVENT_NAME}':`, msg);
            setData(msg);

            setSocketData((prev) => {
              const index = prev.findIndex((item) => item.agent === msg.agent);
              if (index !== -1) {
                const updated = [...prev];
                updated[index] = msg;
                return updated;
              } else {
                return [...prev, msg];
              }
            });
          }
        });

        resolve();
      });

      newSocket.on("disconnect", () => {
        console.log("🔌 Socket disconnected");
      });
    });
  };

  // Cleanup when provider unmounts and on page unload
  useEffect(() => {
    const handleUnload = () => {
      if (activeSocket) {
        console.log("🔄 Page unload — disconnecting socket");
        activeSocket.disconnect();
      }
    };

    window.addEventListener("beforeunload", handleUnload);

    return () => {
      if (activeSocket) {
        activeSocket.disconnect();
        activeSocket = null;
      }
      window.removeEventListener("beforeunload", handleUnload);
    };
  }, []);

  console.log("socketData", socketData, socket, data);

  return (
    <SocketContext.Provider
      value={{
        socket,
        data,
        socketData,
        clearSocket,
        startSocket,
      }}
    >
      {children}
    </SocketContext.Provider>
  );
};
