import React, { useState } from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet, TextInput, Modal, Alert, Image, Clipboard } from 'react-native';
import { Radio, Hash, Plus, Settings, Search, X, Pin, PinOff, Copy } from 'lucide-react-native';
import { useApp, useFilteredChats } from '@/hooks/use-app-store';
import { colors } from '@/constants/colors';
import { useRouter, Stack } from 'expo-router';
import CreateChannelModal from '@/components/CreateChannelModal';
import ChannelAdminModal from '@/components/ChannelAdminModal';
import { Chat } from '@/types/chat';


export default function ChannelsScreen() {
  const router = useRouter();
  const { theme, currentUser, searchChannelById, joinChannel, togglePinChat } = useApp();
  const allChannels = useFilteredChats('channel');
  const themeColors = colors[theme.mode];
  const [localSearch, setLocalSearch] = useState('');
  
  // Filter channels based on local search
  const filteredChannels = allChannels.filter(channel => 
    localSearch === '' || 
    channel.name.toLowerCase().includes(localSearch.toLowerCase()) ||
    channel.id.toLowerCase().includes(localSearch.toLowerCase())
  );
  
  // Sort channels: pinned first, then by creation date
  const channels = filteredChannels.sort((a, b) => {
    if (a.isPinned && !b.isPinned) return -1;
    if (!a.isPinned && b.isPinned) return 1;
    return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
  });
  
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showAdminModal, setShowAdminModal] = useState(false);
  const [selectedChannel, setSelectedChannel] = useState<Chat | null>(null);
  const [showSearchModal, setShowSearchModal] = useState(false);
  const [searchChannelId, setSearchChannelId] = useState('');