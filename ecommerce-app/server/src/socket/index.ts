import { Server, Socket } from 'socket.io';
import { socketAuth } from './middleware/socketAuth';
import { supportChatHandler } from './handlers/supportChat';
import { adminGroupChatHandler } from './handlers/adminGroupChat';
import { orderNotifyHandler } from './handlers/orderNotify';

export default function initSocket(io: Server): void {
  io.use(socketAuth);

  io.on('connection', (socket: Socket) => {
    const user = socket.data.user;
    console.log(`Socket connected: user ${user.id} (${user.role})`);

    // Auto-join personal room
    socket.join(`user:${user.id}`);

    // Register handlers
    supportChatHandler(io, socket);
    adminGroupChatHandler(io, socket);
    orderNotifyHandler(io, socket);

    socket.on('disconnect', () => {
      console.log(`Socket disconnected: user ${user.id}`);
    });
  });
}
