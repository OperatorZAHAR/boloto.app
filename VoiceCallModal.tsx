import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  Modal,
  TouchableOpacity,
  StyleSheet,
  Alert,
  ScrollView,
  Platform,
  TextInput,
} from 'react-native';
import { PhoneOff, Mic, MicOff, UserPlus, X, Volume2 } from 'lucide-react-native';
import { Audio } from 'expo-av';
import { useApp } from '@/hooks/use-app-store';
import { colors } from '@/constants/colors';
import { VoiceCall, CallParticipant, User } from '@/types/chat';


interface VoiceCallModalProps {
  visible: boolean;
  call: VoiceCall | null;
  onClose: () => void;
  onEndCall: () => void;
  onMuteToggle: () => void;
  onAddParticipant: (userId: string) => void;
  participants: CallParticipant[];
  isMuted: boolean;
}


export function VoiceCallModal({
  visible,
  call,
  onClose,
  onEndCall,
  onMuteToggle,
  onAddParticipant,