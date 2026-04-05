import React, { useState, useEffect, useRef } from 'react';
import {
  View, Text, TextInput, TouchableOpacity, FlatList,
  StyleSheet, KeyboardAvoidingView, Platform, Alert,
} from 'react-native';
import { useSocket } from '../../hooks/useSocket';
import { useAuthStore } from '../../store/authStore';
import { SOCKET_EVENTS } from '../../../shared/constants/socketEvents';
import type { ChatMessage } from '../../../shared/types/chat.types';

export default function ChatScreen() {
  const { user } = useAuthStore();
  const socket = useSocket();
  const [ticketId, setTicketId] = useState<string | null>(null);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [subject, setSubject] = useState('');
  const [started, setStarted] = useState(false);
  const listRef = useRef<FlatList>(null);

  useEffect(() => {
    if (!socket) return;
    socket.on(SOCKET_EVENTS.SUPPORT_STARTED, ({ ticketId: id }: { ticketId: string }) => {
      setTicketId(id);
      setStarted(true);
    });
    socket.on(SOCKET_EVENTS.CHAT_MESSAGE_NEW, (msg: ChatMessage) => {
      setMessages((prev) => [...prev, msg]);
      setTimeout(() => listRef.current?.scrollToEnd({ animated: true }), 100);
    });
    socket.on(SOCKET_EVENTS.SUPPORT_AGENT_JOINED, ({ agentName }: { agentName: string }) => {
      const systemMsg = {
        id: Date.now().toString(),
        ticketId: ticketId || '',
        senderId: 0,
        senderRole: 'system' as const,
        message: `${agentName} joined the chat`,
        type: 'text' as const,
        createdAt: new Date(),
      };
      setMessages((prev) => [...prev, systemMsg]);
    });
    return () => {
      socket.off(SOCKET_EVENTS.SUPPORT_STARTED);
      socket.off(SOCKET_EVENTS.CHAT_MESSAGE_NEW);
      socket.off(SOCKET_EVENTS.SUPPORT_AGENT_JOINED);
    };
  }, [socket, ticketId]);

  const startChat = () => {
    if (!subject.trim()) { Alert.alert('Error', 'Please enter a subject'); return; }
    socket?.emit(SOCKET_EVENTS.SUPPORT_START, { subject: subject.trim() });
  };

  const sendMessage = () => {
    if (!input.trim() || !ticketId) return;
    socket?.emit(SOCKET_EVENTS.CHAT_MESSAGE, { ticketId, message: input.trim(), type: 'text' });
    setInput('');
  };

  const closeChat = () => {
    Alert.alert('Close Chat', 'Rate your experience (1-5)', [
      { text: 'Skip', onPress: () => { socket?.emit(SOCKET_EVENTS.SUPPORT_CLOSE, { ticketId }); resetChat(); } },
      ...([1, 2, 3, 4, 5].map((r) => ({
        text: String(r),
        onPress: () => { socket?.emit(SOCKET_EVENTS.SUPPORT_CLOSE, { ticketId, rating: r }); resetChat(); },
      }))),
    ]);
  };

  const resetChat = () => {
    setTicketId(null);
    setMessages([]);
    setStarted(false);
    setSubject('');
  };

  if (!started) {
    return (
      <View style={styles.startContainer}>
        <Text style={styles.startTitle}>Customer Support</Text>
        <Text style={styles.startSubtitle}>How can we help you today?</Text>
        <TextInput
          style={styles.subjectInput}
          placeholder="What do you need help with?"
          value={subject}
          onChangeText={setSubject}
          multiline
        />
        <TouchableOpacity style={styles.startBtn} onPress={startChat}>
          <Text style={styles.startBtnText}>Start Chat</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      keyboardVerticalOffset={90}
    >
      <View style={styles.chatHeader}>
        <Text style={styles.chatTitle}>Support Chat</Text>
        <TouchableOpacity onPress={closeChat}>
          <Text style={styles.closeBtn}>Close</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        ref={listRef}
        data={messages}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.messageList}
        renderItem={({ item }) => {
          if (item.senderRole === 'system') {
            return (
              <View style={styles.systemMsg}>
                <Text style={styles.systemMsgText}>{item.message}</Text>
              </View>
            );
          }
          const isMe = item.senderId === user?.id;
          return (
            <View style={[styles.bubble, isMe ? styles.bubbleMe : styles.bubbleThem]}>
              {!isMe && <Text style={styles.senderName}>{item.senderRole}</Text>}
              <Text style={[styles.bubbleText, isMe && styles.bubbleTextMe]}>{item.message}</Text>
            </View>
          );
        }}
        onContentSizeChange={() => listRef.current?.scrollToEnd({ animated: true })}
      />

      <View style={styles.inputRow}>
        <TextInput
          style={styles.messageInput}
          placeholder="Type a message..."
          value={input}
          onChangeText={setInput}
          onSubmitEditing={sendMessage}
          returnKeyType="send"
        />
        <TouchableOpacity style={styles.sendBtn} onPress={sendMessage}>
          <Text style={styles.sendBtnText}>Send</Text>
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F8F9FA' },
  startContainer: { flex: 1, padding: 24, justifyContent: 'center', backgroundColor: '#F8F9FA' },
  startTitle: { fontSize: 24, fontWeight: 'bold', color: '#212529', marginBottom: 8 },
  startSubtitle: { fontSize: 15, color: '#6c757d', marginBottom: 24 },
  subjectInput: { borderWidth: 1, borderColor: '#dee2e6', borderRadius: 12, padding: 14, fontSize: 15, minHeight: 80, textAlignVertical: 'top', backgroundColor: '#fff', marginBottom: 16 },
  startBtn: { backgroundColor: '#2E86AB', borderRadius: 12, paddingVertical: 14, alignItems: 'center' },
  startBtnText: { color: '#fff', fontSize: 16, fontWeight: '700' },
  chatHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', backgroundColor: '#2E86AB', padding: 16, paddingTop: 56 },
  chatTitle: { fontSize: 18, fontWeight: 'bold', color: '#fff' },
  closeBtn: { color: 'rgba(255,255,255,0.8)', fontSize: 14 },
  messageList: { padding: 12, gap: 8 },
  systemMsg: { alignSelf: 'center', backgroundColor: '#e9ecef', borderRadius: 12, paddingHorizontal: 12, paddingVertical: 4, marginVertical: 4 },
  systemMsgText: { fontSize: 12, color: '#6c757d' },
  bubble: { maxWidth: '75%', padding: 12, borderRadius: 16, marginBottom: 4 },
  bubbleMe: { alignSelf: 'flex-end', backgroundColor: '#2E86AB', borderBottomRightRadius: 4 },
  bubbleThem: { alignSelf: 'flex-start', backgroundColor: '#fff', borderBottomLeftRadius: 4, elevation: 1, shadowColor: '#000', shadowOpacity: 0.05, shadowRadius: 4 },
  senderName: { fontSize: 11, color: '#6c757d', marginBottom: 2 },
  bubbleText: { fontSize: 14, color: '#212529' },
  bubbleTextMe: { color: '#fff' },
  inputRow: { flexDirection: 'row', padding: 12, backgroundColor: '#fff', borderTopWidth: 1, borderTopColor: '#e9ecef', gap: 8 },
  messageInput: { flex: 1, borderWidth: 1, borderColor: '#dee2e6', borderRadius: 20, paddingHorizontal: 16, paddingVertical: 10, fontSize: 15 },
  sendBtn: { backgroundColor: '#2E86AB', borderRadius: 20, paddingHorizontal: 16, justifyContent: 'center' },
  sendBtnText: { color: '#fff', fontWeight: '600' },
});
