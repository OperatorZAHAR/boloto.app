export interface User {
  id: string;
  name: string;
  nickname: string;
  login?: string;
  password?: string;
  avatar?: string;
  createdAt: string;
}


export interface Message {
  id: string;
  chatId: string;
  senderId: string;
  senderName: string;
  content: string;
  type: 'text' | 'image' | 'video' | 'audio' | 'file';
  timestamp: string;
  edited?: boolean;
  deleted?: boolean;
  mediaUri?: string; // for image, video, audio files
  mediaDuration?: number; // for audio/video duration in seconds
  mediaSize?: { width: number; height: number; size?: number }; // for images/videos/files
  reactions: {
    kvayk: string[]; // user ids who reacted
    kvoho: string[];
  };
}


export interface BlockedUser {
  userId: string;
  blockUntil: string | null; // null means permanent
  reason: string;
}


export interface Chat {