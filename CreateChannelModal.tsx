import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Modal,
  StyleSheet,
  Alert,
  Switch,
  ScrollView,
  Image,
} from 'react-native';
import { X, Users, Globe, Lock, Camera } from 'lucide-react-native';
import * as ImagePicker from 'expo-image-picker';
import { colors } from '@/constants/colors';
import { useApp } from '@/hooks/use-app-store';


interface CreateChannelModalProps {
  visible: boolean;
  onClose: () => void;
}


export default function CreateChannelModal({ visible, onClose }: CreateChannelModalProps) {
  const { theme, createChannel } = useApp();
  const themeColors = colors[theme.mode];
  
  const [channelName, setChannelName] = useState('');
  const [description, setDescription] = useState('');
  const [isPublic, setIsPublic] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const [avatar, setAvatar] = useState<string | null>(null);


  const handleCreate = async () => {
    if (!channelName.trim()) {
      Alert.alert('Ошибка', 'Введите название канала');