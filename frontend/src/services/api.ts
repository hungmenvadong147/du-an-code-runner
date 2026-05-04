import axios from 'axios';
import {
  CodeExecutionRequest,
  CodeExecutionResponse,
  SubmissionRequest,
  SubmissionResponse,
  Lesson,
  UserProgressResponse,
  UpdateProgressRequest,
  Progress
} from '../types';

const API_BASE_URL = '/api';

// Tạo axios instance
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// API để chạy code
export const runCode = async (
  request: CodeExecutionRequest
): Promise<CodeExecutionResponse> => {
  try {
    const response = await api.post('/run', request);
    return response.data;
  } catch (error) {
    console.error('Error running code:', error);
    throw error;
  }
};

// API để submit bài tập
export const submitCode = async (
  request: SubmissionRequest & { userId?: string }
): Promise<SubmissionResponse> => {
  try {
    const response = await api.post('/submit', request);
    return response.data;
  } catch (error) {
    console.error('Error submitting code:', error);
    throw error;
  }
};

// API để lấy danh sách bài học
export const getLessons = async (): Promise<Lesson[]> => {
  try {
    const response = await api.get('/lessons');
    return response.data;
  } catch (error) {
    console.error('Error fetching lessons:', error);
    throw error;
  }
};

// API để lấy chi tiết bài học
export const getLesson = async (id: string): Promise<Lesson> => {
  try {
    const response = await api.get(`/lessons/${id}`);
    return response.data;
  } catch (error) {
    console.error('Error fetching lesson:', error);
    throw error;
  }
};

// ============ Progress API ============

// Lấy toàn bộ tiến trình của user
export const getUserProgress = async (userId: string): Promise<UserProgressResponse> => {
  try {
    const response = await api.get(`/progress/${userId}`);
    return response.data;
  } catch (error) {
    console.error('Error fetching user progress:', error);
    throw error;
  }
};

// Cập nhật tiến trình
export const updateProgress = async (
  request: UpdateProgressRequest
): Promise<{ success: boolean; progress: Progress }> => {
  try {
    const response = await api.post('/progress/update', request);
    return response.data;
  } catch (error) {
    console.error('Error updating progress:', error);
    throw error;
  }
};

// Lấy progress của một bài học
export const getLessonProgress = async (
  userId: string,
  lessonId: string
): Promise<Progress> => {
  try {
    const response = await api.get(`/progress/${userId}/${lessonId}`);
    return response.data;
  } catch (error) {
    console.error('Error fetching lesson progress:', error);
    throw error;
  }
};

// Lấy bài học tiếp theo
export const getNextLesson = async (
  userId: string
): Promise<{ nextLessonId: string | null; message?: string }> => {
  try {
    const response = await api.get(`/progress/${userId}/next-lesson`);
    return response.data;
  } catch (error) {
    console.error('Error fetching next lesson:', error);
    throw error;
  }
};

// Reset progress (để test)
export const resetProgress = async (userId: string): Promise<void> => {
  try {
    await api.delete(`/progress/${userId}/reset`);
  } catch (error) {
    console.error('Error resetting progress:', error);
    throw error;
  }
};
