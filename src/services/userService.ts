import { UpdateUserDto, User } from "@/types/user";

const BASE_URL = 'https://jsonplaceholder.typicode.com'

export class ApiError extends Error {
  constructor(public status: number, message: string) {
    super(message)
    this.name = 'ApiError'
  }
}

async function handleResponse<T>(response: Response): Promise<T> {
  if (!response.ok) {
    const errorData = await response.json().catch(() => null)
    const message = errorData?.message || `Error HTTP ${response.status}`;
    throw new ApiError(response.status, message);
  }
  return response.json();
}

export const userService = {
  async getUserById(userId: string, signal?: AbortSignal): Promise<User> {
    const response = await fetch(`${BASE_URL}/users/${userId}`, { signal });
    return handleResponse<User>(response);
  },

  async updateUser(userId: string, data: UpdateUserDto): Promise<User> {
    const response = await fetch(`${BASE_URL}/users/${userId}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    return handleResponse<User>(response);
  },
};