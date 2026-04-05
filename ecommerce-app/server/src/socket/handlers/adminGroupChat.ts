import { Server, Socket } from 'socket.io';
import AdminGroupMember from '../../models/AdminGroupMember';
import AdminGroupMessage from '../../models/AdminGroupMessage';
import User from '../../models/User';

export const adminGroupChatHandler = (io: Server, socket: Socket): void => {
  if (socket.data.user.role !== 'admin' && socket.data.user.role !== 'support') return;

  socket.on('admin:groups:join_all', async () => {
    const memberships = await AdminGroupMember.findAll({
      where: { adminId: socket.data.user.id },
    });
    memberships.forEach((m) => socket.join(`admin:group:${m.groupId}`));
    socket.join('admin:panel');
  });

  socket.on('admin:group:message', async ({
    groupId, message, type = 'text', fileUrl,
  }: { groupId: number; message: string; type?: string; fileUrl?: string }) => {
    const isMember = await AdminGroupMember.findOne({
      where: { groupId, adminId: socket.data.user.id },
    });
    if (!isMember) return;

    const msg = await AdminGroupMessage.create({
      groupId,
      senderId: socket.data.user.id,
      message,
      type: type as 'text' | 'image' | 'file',
      fileUrl,
    });
    io.to(`admin:group:${groupId}`).emit('admin:group:message:new', {
      ...msg.toJSON(),
      sender: { id: socket.data.user.id, name: socket.data.user.name },
    });
  });

  socket.on('admin:group:react', async ({ messageId, emoji }: { messageId: string; emoji: string }) => {
    const msg = await AdminGroupMessage.findByPk(messageId);
    if (!msg) return;
    const reactions = (msg.reactions as Record<string, number[]>) || {};
    if (!reactions[emoji]) reactions[emoji] = [];
    const idx = reactions[emoji].indexOf(socket.data.user.id);
    idx > -1 ? reactions[emoji].splice(idx, 1) : reactions[emoji].push(socket.data.user.id);
    await msg.update({ reactions });
    io.to(`admin:group:${msg.groupId}`).emit('admin:group:reaction', { messageId, reactions });
  });

  socket.on('admin:presence', async ({ status }: { status: 'online' | 'away' | 'offline' }) => {
    await User.update({ onlineStatus: status }, { where: { id: socket.data.user.id } });
    io.to('admin:panel').emit('admin:presence:update', {
      userId: socket.data.user.id,
      status,
    });
  });
};
