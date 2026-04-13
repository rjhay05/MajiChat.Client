/**
 * Generic Result/Response wrapper matching backend response format
 * Handles both successful responses with data and error responses
 */

export interface ApiResult<T = void> {
  isSuccess: boolean;
  isFailure: boolean;
  value?: T;
  errors: string[];
}

/**
 * Auth-related DTOs
 */

export interface LoginRequest {
  email: string;
  password: string;
}

export interface AuthResponse {
  token: string;
  userId: string;
  userName: string;
  email: string;
  displayName: string;
}

export interface RegisterRequest {
  email: string;
  password: string;
  confirmPassword: string;
  username: string;
  displayName: string;
  dateOfBirth?: string;
}

/**
 * Chat-related DTOs
 */

export interface Server {
  id: string;
  name: string;
  emoji?: string;
  color?: string;
}

export interface Channel {
  id: string;
  name: string;
  type: 'text' | 'voice';
  serverId: string;
}

export interface Message {
  id: string;
  content: string;
  authorId: string;
  authorName: string;
  authorAvatar?: string;
  channelId: string;
  timestamp: string;
  edited?: boolean;
}

export interface User {
  id: string;
  username: string;
  displayName: string;
  email: string;
  avatar?: string;
  status?: 'online' | 'offline' | 'idle';
}
/**
 * User & Friend Request DTOs
 */

export interface SearchUserRequest {
  username: string;
}

export interface SearchUserResponse {
  users: UserSearchResult[];
}

export interface UserSearchResult {
  id: string;
  userName: string;
  displayName: string;
  avatar?: string;
  status: 'online' | 'offline' | 'idle';
  isFriend: boolean;
  requestSent?: boolean;
}

export interface SendFriendRequestRequest {
  receiverId: string;
}

export interface FriendRequestsResponse {
  friendRequest: FriendRequest[];
}

export interface FriendRequest {
  id: string;
  senderId: string;
  senderUserName: string;
  senderDisplayName: string;
  senderAvatar?: string;
  timestamp: string;
  status: string;
}

export interface Friend {
  id: string;
  username: string;
  displayName: string;
  avatar?: string;
  status: 'online' | 'offline' | 'idle';
}

/**
 * Direct Message (DM) DTOs - Aligned with Backend MessageInfoDto
 */

export interface MessageInfoDto {
  userId: string;
  recipientId?: string;  // Optional - set when sending, may be included when receiving
  userName: string;
  avatarUrl: string;
  content: string; 
  timeStamp: string;
}

// Legacy DTO (kept for backward compatibility)
export interface SendMessageRequest {
  receiverId: string;
  content: string;
}

export interface MessageDto {
  id: string;
  senderId: string;
  senderName: string;
  senderAvatar?: string;
  receiverId: string;
  content: string;
  timestamp: string;
  isRead?: boolean;
}

export interface SendMessageResponse {
  isSuccess: boolean;
  message?: MessageDto;
  errors?: string[];
}

export interface LoadChatHistoryRequest {
  friendId: string;
  limit?: number;
  offset?: number;
}

export interface LoadChatHistoryResponse {
  messages: MessageDto[];
  total: number;
}

// For receiving messages from backend
export interface ReceiveMessageNotification {
  userId: string;
  userName: string;
  avatar?: string;
  content: string;
  timestamp: string;
}