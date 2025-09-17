import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Animated, Image, Dimensions, Platform, Alert, Linking, Modal } from 'react-native';
import { Audio, Video } from 'expo-av';
import { Play, Pause, Forward, FileText, Download, X } from 'lucide-react-native';
import Slider from '@react-native-community/slider';
import * as FileSystem from 'expo-file-system';


import { Message } from '@/types/chat';
import { useApp } from '@/hooks/use-app-store';
import { colors } from '@/constants/colors';


const { width: screenWidth } = Dimensions.get('window');


interface MessageBubbleProps {
  message: Message;
  isOwn: boolean;
}


interface AudioPlayerProps {
  uri: string;
  duration?: number;
  themeColors: any;
  messageId: string;
}


function AudioPlayer({ uri, duration, themeColors, messageId }: AudioPlayerProps) {
  const [sound, setSound] = useState<Audio.Sound | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [position, setPosition] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const [playbackRate, setPlaybackRate] = useState(1.0);
  const [totalDuration, setTotalDuration] = useState(duration ? duration * 1000 : 0);


  const playPauseAudio = async () => {
    try {
      setIsLoading(true);