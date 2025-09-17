import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Modal,
  StyleSheet,
  Alert,
  ScrollView,
  TextInput,
  Switch,
  Image,
  FlatList,
} from 'react-native';
import { X, Settings, Users, Globe, Lock, Trash2, Edit3, Camera, UserPlus, Search, Ban, UserMinus, MessageSquare, MessageSquareOff } from 'lucide-react-native';
import * as ImagePicker from 'expo-image-picker';
import { colors } from '@/constants/colors';
import { useApp } from '@/hooks/use-app-store';
import { Chat } from '@/types/chat';


interface ChannelAdminModalProps {
  visible: boolean;
  onClose: () => void;
  channel: Chat;
}


export default function ChannelAdminModal({ visible, onClose, channel }: ChannelAdminModalProps) {
  const { theme, updateChannel, deleteChannel, currentUser, friends, searchUserById, addUserToChat } = useApp();
  const themeColors = colors[theme.mode];
  
  const [editMode, setEditMode] = useState(false);
  const [channelName, setChannelName] = useState(channel.name);
  const [description, setDescription] = useState(channel.description || '');
  const [isPublic, setIsPublic] = useState(channel.isPublic ?? true);
  const [isLoading, setIsLoading] = useState(false);
  const [avatar, setAvatar] = useState<string | null>(channel.avatar || null);