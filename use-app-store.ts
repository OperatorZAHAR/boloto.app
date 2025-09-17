import createContextHook from '@nkzw/create-context-hook';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useEffect, useState, useCallback } from 'react';
import { User, Chat, Message, AppTheme, VoiceCall, CallParticipant } from '@/types/chat';
import { translations } from '@/constants/translations';


const STORAGE_KEYS = {
  USER: '@swamp_user',
  CHATS: '@swamp_chats',
  MESSAGES: '@swamp_messages',
  THEME: '@swamp_theme',
  MESSAGE_COUNT: '@swamp_message_count',
  FRIENDS: '@swamp_friends',
  BLOCKED_USERS: '@swamp_blocked_users',
  FRIEND_REQUEST_SHOWN: '@swamp_friend_request_shown',
  BACKGROUND_IMAGE: '@swamp_background_image',
  FRAME_COLOR: '@swamp_frame_color'
};


export const [AppProvider, useApp] = createContextHook(() => {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [chats, setChats] = useState<Chat[]>([]);
  const [messages, setMessages] = useState<Message[]>([]);
  const [theme, setTheme] = useState<AppTheme>({ mode: 'dark', language: 'ru' });
  const [isLoading, setIsLoading] = useState(true);
  const [messageCount, setMessageCount] = useState(0);
  const [friends, setFriends] = useState<User[]>([]);
  const [blockedUsers, setBlockedUsers] = useState<User[]>([]);
  const [friendRequestShown, setFriendRequestShown] = useState(false);
  const [backgroundImage, setBackgroundImage] = useState<string | null>(null);
  const [frameColor, setFrameColor] = useState<string>('#4CAF50');
  const [activeCall, setActiveCall] = useState<VoiceCall | null>(null);
  const [callParticipants, setCallParticipants] = useState<CallParticipant[]>([]);


  const t = translations.ru;

