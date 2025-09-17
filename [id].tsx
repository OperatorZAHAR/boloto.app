import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
  Animated,
  Alert,
  Modal,
  Clipboard,
  Image,
} from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { ArrowLeft, Send, Paperclip, Mic, Image as ImageIcon, Video, MoreVertical, Trash2, UserPlus, X, FileText, Copy, LogOut, Check, Phone } from 'lucide-react-native';
import * as ImagePicker from 'expo-image-picker';
import * as DocumentPicker from 'expo-document-picker';
import { Audio, Video as ExpoVideo } from 'expo-av';
import { useApp, useChatMessages } from '@/hooks/use-app-store';
import { MessageBubble } from '@/components/MessageBubble';
import { VoiceCallModal } from '@/components/VoiceCallModal';
import { colors } from '@/constants/colors';


export default function ChatScreen() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const { theme, t, currentUser, chats, sendMessage, deleteChat, deleteChannel, searchUserById, addUserToChat, leaveChannel, activeCall, callParticipants, startVoiceCall, endVoiceCall, addCallParticipant, toggleCallMute } = useApp();
  const messages = useChatMessages(id as string);
  const [inputText, setInputText] = useState('');
  const [isRecording, setIsRecording] = useState(false);
  const [recording, setRecording] = useState<Audio.Recording | null>(null);
  const [showAttachments, setShowAttachments] = useState(false);