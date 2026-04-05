import { useEffect, useRef } from 'react';
import { io, Socket } from 'socket.io-client';
import { tokenService } from '../services/tokenService';

let instance: Socket | null = null;

export function useSocket(): Socket | null {
  const socketRef = useRef<Socket | null>(null);

  useEffect(() => {
    let mounted = true;

    tokenService.getAccessToken().then((token) => {
      if (!token || !mounted) return;
      if (instance) { socketRef.current = instance; return; }

      instance = io(process.env.EXPO_PUBLIC_API_URL!, {
        auth: { token },
        autoConnect: true,
        reconnection: true,
        reconnectionAttempts: 5,
        reconnectionDelay: 1000,
      });
      socketRef.current = instance;
    });

    return () => { mounted = false; };
  }, []);

  return socketRef.current;
}

export function disconnectSocket(): void {
  instance?.disconnect();
  instance = null;
}
