import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Phone, PhoneOff } from 'lucide-react-native';
import { useApp } from '@/hooks/use-app-store';
import { colors } from '@/constants/colors';


export function GlobalCallIndicator() {
  const { theme, activeCall, callParticipants, endVoiceCall, chats } = useApp();
  const themeColors = colors[theme.mode];
  
  if (!activeCall || activeCall.status === 'ended') return null;
  
  const chat = chats.find(c => c.id === activeCall.chatId);
  const connectedParticipants = callParticipants.filter(p => p.isConnected);
  
  return (
    <View style={[styles.container, { backgroundColor: themeColors.primary }]}>
      <View style={styles.content}>
        <Phone size={16} color="#fff" />
        <View style={styles.info}>
          <Text style={styles.chatName} numberOfLines={1}>
            {chat?.name || 'Голосовой звонок'}
          </Text>
          <Text style={styles.status}>
            {activeCall.status === 'calling' 
              ? 'Звонок...' 
              : `${connectedParticipants.length} участников`
            }
          </Text>
        </View>
      </View>
      
      <TouchableOpacity
        style={styles.endButton}
        onPress={endVoiceCall}
        activeOpacity={0.7}