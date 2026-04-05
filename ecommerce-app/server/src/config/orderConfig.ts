export type OrderChannelMode = 'ONLINE_ONLY' | 'OFFLINE_ONLY' | 'HYBRID';

export const ORDER_CONFIG = {
  channelMode: (process.env.ORDER_CHANNEL_MODE || 'HYBRID') as OrderChannelMode,
  get allowsOnline() {
    return this.channelMode !== 'OFFLINE_ONLY';
  },
  get allowsOffline() {
    return this.channelMode !== 'ONLINE_ONLY';
  },
};
