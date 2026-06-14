import { useEffect, useRef, useState, useCallback } from "react";

type MessageData = any;

interface UseWebSocketOptions {
  url: string;
  reconnectInterval?: number; // ms
}

export const useWebSocket = ({ url, reconnectInterval = 3000 }: UseWebSocketOptions) => {
  const wsRef = useRef<WebSocket | null>(null);
   const reconnectTimeout = useRef<number | null>(null);
  const [messages, setMessages] = useState<MessageData[]>([]);
  const [connected, setConnected] = useState(false);

  const connect = useCallback(() => {
    if (wsRef.current && wsRef.current.readyState !== WebSocket.CLOSED) {
      wsRef.current.close();
    }

    wsRef.current = new WebSocket(url);

    wsRef.current.onopen = () => {
      setConnected(true);
      console.log("WebSocket connected");
    };

    wsRef.current.onmessage = (event) => {
      try {
        const data = JSON.parse(event.data);
        setMessages((prev) => [...prev, data]);
      } catch {
        setMessages((prev) => [...prev, event.data]);
      }
    };

    wsRef.current.onclose = () => {
      setConnected(false);
      console.log("WebSocket closed, reconnecting in", reconnectInterval, "ms");

      reconnectTimeout.current = setTimeout(connect, reconnectInterval);
    };

    wsRef.current.onerror = (error) => {
      console.error("WebSocket error", error);
    };
  }, [url, reconnectInterval]);

  const sendMessage = useCallback((data: any) => {
    if (wsRef.current && wsRef.current.readyState === WebSocket.OPEN) {
      wsRef.current.send(JSON.stringify(data));
    } else {
      console.warn("WebSocket not connected");
    }
  }, []);

  useEffect(() => {
    connect();

    return () => {
      if (reconnectTimeout.current) clearTimeout(reconnectTimeout.current);
      wsRef.current?.close();
    };
  }, [connect]);

  return { messages, sendMessage, connected };
};
