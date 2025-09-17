import React, { useState } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  TextInput,
  Modal,
  Alert,
  ScrollView,
} from 'react-native';
import { useRouter, Stack } from 'expo-router';
import { Plus, Search, Users, MessageCircle, Trash2, UserPlus, Pin, PinOff, Star, Phone } from 'lucide-react-native';
import { useApp, useFilteredChats } from '@/hooks/use-app-store';
import { colors } from '@/constants/colors';
import { Chat, User } from '@/types/chat';


export default function ChatsScreen() {
  const router = useRouter();
  const { theme, t, createChat, deleteChat, searchUserById, createDirectChat, friends, togglePinChat, createFavoritesChat, startVoiceCall } = useApp();
  const allChats = useFilteredChats();
  const [searchQuery, setSearchQuery] = useState('');
  const [showNewChat, setShowNewChat] = useState(false);
  const [showUserSearch, setShowUserSearch] = useState(false);
  const [showAddUsers, setShowAddUsers] = useState(false);
  const [newChatName, setNewChatName] = useState('');
  const [userSearchId, setUserSearchId] = useState('');
  const [foundUser, setFoundUser] = useState<User | null>(null);
  const [isSearching, setIsSearching] = useState(false);
  const [selectedUsers, setSelectedUsers] = useState<string[]>([]);
  
  const themeColors = colors[theme.mode];


  const sortedChats = allChats
    .filter(chat => chat.type !== 'channel')