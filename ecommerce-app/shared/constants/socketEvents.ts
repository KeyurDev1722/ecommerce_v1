export const SOCKET_EVENTS = {
  // Support Chat
  SUPPORT_START: 'support:start',
  SUPPORT_STARTED: 'support:started',
  SUPPORT_NEW_TICKET: 'support:new_ticket',
  SUPPORT_ASSIGN: 'support:assign',
  SUPPORT_AGENT_JOINED: 'support:agent_joined',
  SUPPORT_CLOSE: 'support:close',
  SUPPORT_CLOSED: 'support:closed',

  // Chat Messages
  CHAT_MESSAGE: 'chat:message',
  CHAT_MESSAGE_NEW: 'chat:message:new',
  CHAT_TYPING: 'chat:typing',

  // Admin Group Chat
  ADMIN_GROUP_MESSAGE: 'admin:group:message',
  ADMIN_GROUP_MESSAGE_NEW: 'admin:group:message:new',
  ADMIN_GROUP_REACT: 'admin:group:react',
  ADMIN_GROUP_REACTION: 'admin:group:reaction',
  ADMIN_GROUPS_JOIN_ALL: 'admin:groups:join_all',

  // Presence
  ADMIN_PRESENCE: 'admin:presence',
  ADMIN_PRESENCE_UPDATE: 'admin:presence:update',

  // Notifications
  NOTIFICATION_PUSH: 'notification:push',
  ORDER_STATUS_UPDATE: 'order:status:update',
} as const;
