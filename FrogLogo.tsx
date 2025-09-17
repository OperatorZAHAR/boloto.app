import React from 'react';
import { View, StyleSheet } from 'react-native';
import Svg, { Circle, Path, Ellipse } from 'react-native-svg';


interface FrogLogoProps {
  size?: number;
  color?: string;
}


export function FrogLogo({ size = 100, color = '#6fb83d' }: FrogLogoProps) {
  return (
    <View style={[styles.container, { width: size, height: size }]}>
      <Svg width={size} height={size} viewBox="0 0 100 100">
        {/* Body */}
        <Ellipse cx="50" cy="60" rx="35" ry="30" fill={color} />
        
        {/* Head */}
        <Circle cx="50" cy="35" r="25" fill={color} />
        
        {/* Eyes */}
        <Circle cx="38" cy="30" r="8" fill="#fff" />
        <Circle cx="62" cy="30" r="8" fill="#fff" />
        <Circle cx="38" cy="32" r="5" fill="#000" />
        <Circle cx="62" cy="32" r="5" fill="#000" />
        
        {/* Eye highlights */}
        <Circle cx="40" cy="30" r="2" fill="#fff" />
        <Circle cx="64" cy="30" r="2" fill="#fff" />
        
        {/* Mouth */}
        <Path
          d="M 35 42 Q 50 48 65 42"
          stroke="#2d5016"
          strokeWidth="2"
          fill="none"
          strokeLinecap="round"