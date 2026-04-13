import {
  ApiResult,
  AuthResponse,
  LoginRequest,
  RegisterRequest,
} from '../models/Dto';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

const LOGIN_ENDPOINT = '/api/auth/login';
const REGISTER_ENDPOINT = '/api/auth/register';

const AUTH_TOKEN_KEY = import.meta.env.VITE_AUTH_TOKEN_KEY ;  
const USER_DATA_KEY = import.meta.env.VITE_USER_DATA_KEY;

type JsonObject = Record<string, unknown>;

function getApiUrl(path: string) {
  return `${API_BASE_URL}${path}`;
}

function extractToken(result: ApiResult<AuthResponse>): string | null {
  if (!result.isSuccess || !result.value || !result.value.token) {
    return null;
  }
  return result.value.token;
}

function extractUserData(result: ApiResult<AuthResponse>): AuthResponse | null {
  if (!result.isSuccess || !result.value) {
    return null;
  }
  return result.value;
}

function extractApiError(result: unknown): string | null {
  if (!result || typeof result !== 'object') {
    return 'Unknown error occurred';
  }

  const apiResult = result as JsonObject;

  // Check for errors array
  if (Array.isArray(apiResult.errors) && apiResult.errors.length > 0) {
    const firstError = apiResult.errors[0];
    if (typeof firstError === 'string' && firstError.trim().length > 0) {
      return firstError;
    }
  }

  // Fallback to isFailure flag or generic message
  return apiResult.isFailure ? 'Request failed. Please try again.' : null;
}

async function request<T = void>(path: string, body: unknown): Promise<ApiResult<T>> {
  const response = await fetch(getApiUrl(path), {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(body)
  });

  // Extract response text and parse as JSON if possible, otherwise return null
  const text = await response.text();
  const json = text ? JSON.parse(text) : null;

  if (!response.ok) {
    throw new Error(extractApiError(json) ?? 'Request failed. Please try again.');
  }

  return json as ApiResult<T>;
}

export async function loginUser(payload: LoginRequest): Promise<AuthResponse> {
  const result = await request<AuthResponse>(LOGIN_ENDPOINT, payload);
  const token = extractToken(result);
  const userData = extractUserData(result);

  if (!token || !userData) {
    throw new Error('Login succeeded but no token or user data was returned by the API.');
  }

  return userData;
}

export async function registerUser(payload: RegisterRequest): Promise<boolean> {
  const result = await request(REGISTER_ENDPOINT, payload);

  return result.isSuccess ? true : false;
}

export function setAuthToken(token: string) {
  localStorage.setItem(AUTH_TOKEN_KEY, token);
}

export function getAuthToken() {
  return localStorage.getItem(AUTH_TOKEN_KEY);
}

export function clearAuthToken() {
  localStorage.removeItem(AUTH_TOKEN_KEY);
}

export function setUserData(userData: AuthResponse) {
  localStorage.setItem(USER_DATA_KEY, JSON.stringify(userData));
}

export function getUserData(): AuthResponse | null {
  const data = localStorage.getItem(USER_DATA_KEY);
  if (!data) return null;
  try {
    return JSON.parse(data) as AuthResponse;
  } catch {
    return null;
  }
}

export function clearUserData() {
  localStorage.removeItem(USER_DATA_KEY);
}