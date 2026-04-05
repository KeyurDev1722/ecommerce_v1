import { Server, Socket } from 'socket.io';

export const orderNotifyHandler = (_io: Server, socket: Socket): void => {
  socket.on('order:track', ({ orderId }: { orderId: number }) => {
    socket.join(`order:${orderId}`);
  });

  socket.on('order:untrack', ({ orderId }: { orderId: number }) => {
    socket.leave(`order:${orderId}`);
  });
};

// Utility to emit order status update from anywhere in the app
export const emitOrderStatusUpdate = (io: Server, orderId: number, status: string) => {
  io.to(`order:${orderId}`).emit('order:status:update', { orderId, status });
};
