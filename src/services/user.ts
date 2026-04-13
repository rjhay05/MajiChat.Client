import {
  ApiResult,
  SearchUserResponse,
  SendFriendRequestRequest,
  FriendRequest,
  Friend,
  UserSearchResult,
} from '../models/Dto';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

const SEARCH_USERS_ENDPOINT = '/api/users/search';
const SEND_FRIEND_REQUEST_ENDPOINT = '/api/friends/request/send';
const GET_FRIEND_REQUESTS_ENDPOINT = '/api/friends/requests';
const ACCEPT_FRIEND_REQUEST_ENDPOINT = '/api/friends/request/accept';
const REJECT_FRIEND_REQUEST_ENDPOINT = '/api/friends/request/reject';
const GET_FRIENDS_ENDPOINT = '/api/friends';

function getApiUrl(path: string) {
  return `${API_BASE_URL}${path}`;
}

function getAuthHeaders() {
  const token = localStorage.getItem('majichat_token');
  return {
    'Content-Type': 'application/json',
    ...(token && { 'Authorization': `Bearer ${token}` }),
  };
}

async function request<T = void>(
  path: string,
  method: 'GET' | 'POST' | 'PUT' | 'DELETE' = 'GET',
  body?: unknown
): Promise<ApiResult<T>> {
  const fetchOptions: RequestInit = {
    method,
    headers: getAuthHeaders(),
  };

  if (body) {
    fetchOptions.body = JSON.stringify(body);
  }

  const response = await fetch(getApiUrl(path), fetchOptions);

  const text = await response.text();
  const json = text ? JSON.parse(text) : null;

  if (!response.ok) {
    const errorMessage =
      json?.errors?.[0] ||
      json?.message ||
      'Request failed. Please try again.';
    throw new Error(errorMessage);
  }

  return json as ApiResult<T>;
}

export async function searchUsers(username: string): Promise<UserSearchResult[]> {
  const result = await request<SearchUserResponse>(
    `${SEARCH_USERS_ENDPOINT}?username=${encodeURIComponent(username)}`,
    'GET'
  );

  if (!result.isSuccess || !result.value) {
    return [];
  }

  return result.value.users;
}

export async function sendFriendRequest(receiverId: string): Promise<void> {
  const result = await request<void>(
    SEND_FRIEND_REQUEST_ENDPOINT,
    'POST',
    { receiverId } as SendFriendRequestRequest
  );

  if (!result.isSuccess) {
    throw new Error('Failed to send friend request');
  }
}

export async function getFriendRequests(): Promise<FriendRequest[]> {
  const result = await request<{ friendRequests: FriendRequest[] }>(
    GET_FRIEND_REQUESTS_ENDPOINT,
    'GET'
  );

  if (!result.isSuccess || !result.value) {
    return [];
  }

  return result.value.friendRequests as FriendRequest[];
}

export async function acceptFriendRequest(requestId: string): Promise<void> {
  const result = await request<void>(
    `${ACCEPT_FRIEND_REQUEST_ENDPOINT}/${requestId}`,
    'GET'
  );

  if (!result.isSuccess) {
    throw new Error('Failed to accept friend request');
  }
}

export async function rejectFriendRequest(requestId: string): Promise<void> {
  const result = await request<void>(
    `${REJECT_FRIEND_REQUEST_ENDPOINT}/${requestId}`,
    'POST'
  );

  if (!result.isSuccess) {
    throw new Error('Failed to reject friend request');
  }
}

export async function getFriends(): Promise<Friend[]> {
  const result = await request<{ friends: Friend[] }>(
    GET_FRIENDS_ENDPOINT,
    'GET'
  );

  if (!result.isSuccess || !result.value) {
    return [];
  }

  return result.value.friends;
}

