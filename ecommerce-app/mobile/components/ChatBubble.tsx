import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import type { ChatMessage } from '../../shared/types/chat.types';

interface Props {
  message: ChatMessage;
  isMe: boolean;
}

export default function ChatBubble({ message, isMe }: Props) {
  if (message.senderRole === 'system') {
    return (
      <View style={styles.systemContainer}>
        <Text style={styles.systemText}>{message.message}</Text>
      </View>
    );
  }

  return (
    <View style={[styles.container, isMe ? styles.containerMe : styles.containerThem]}>
      {!isMe && <Text style={styles.senderRole}>{message.senderRole}</Text>}
      <Text style={[styles.text, isMe && styles.textMe]}>{message.message}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { maxWidth: '75%', padding: 12, borderRadius: 16, marginBottom: 4 },
  containerMe: { alignSelf: 'flex-end', backgroundColor: '#2E86AB', borderBottomRightRadius: 4 },
  containerThem: { alignSelf: 'flex-start', backgroundColor: '#fff', borderBottomLeftRadius: 4, elevation: 1, shadowColor: '#000', shadowOpacity: 0.05, shadowRadius: 4 },
  senderRole: { fontSize: 11, color: '#6c757d', marginBottom: 2, textTransform: 'capitalize' },
  text: { fontSize: 14, color: '#212529' },
  textMe: { color: '#fff' },
  systemContainer: { alignSelf: 'center', backgroundColor: '#e9ecef', borderRadius: 12, paddingHorizontal: 12, paddingVertical: 4, marginVertical: 4 },
  systemText: { fontSize: 12, color: '#6c757d' },
});
