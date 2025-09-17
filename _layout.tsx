import { Tabs, useRouter, useSegments } from "expo-router";
import { MessageCircle, Radio, User } from "lucide-react-native";
import React, { useRef, useEffect } from "react";
import { useApp } from "@/hooks/use-app-store";
import { colors } from "@/constants/colors";
import { Platform, PanResponder, Dimensions, View } from "react-native";


export default function TabLayout() {
  const { theme, t } = useApp();
  const themeColors = colors[theme.mode];
  const router = useRouter();
  const segments = useSegments();
  const screenWidth = Dimensions.get('window').width;
  
  const getCurrentTabIndex = () => {
    const currentTab = segments[segments.length - 1];
    console.log('Current tab segments:', segments, 'Current tab:', currentTab);
    
    // Handle different possible segment structures
    if (currentTab === 'index' || !currentTab || currentTab === '') return 0;
    if (currentTab === 'channels') return 1;
    if (currentTab === 'profile') return 2;
    
    // Fallback: check if we're in the tabs directory
    if (segments.includes('(tabs)')) {
      const tabIndex = segments.indexOf('(tabs)');
      const nextSegment = segments[tabIndex + 1];
      if (nextSegment === 'channels') return 1;
      if (nextSegment === 'profile') return 2;
    }
    
    return 0; // Default to chats
  };
  
  const navigateToTab = (index: number) => {
    console.log('Navigating to tab index:', index);