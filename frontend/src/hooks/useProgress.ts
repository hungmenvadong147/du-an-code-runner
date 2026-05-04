import { useState, useEffect, useCallback } from 'react';
import { UserProgressResponse, ProgressStatus } from '../types';
import { getUserProgress, updateProgress } from '../services/api';

// User ID mặc định (guest user)
const DEFAULT_USER_ID = 'guest';

/**
 * Custom hook để quản lý progress
 */
export const useProgress = () => {
  const [progressData, setProgressData] = useState<UserProgressResponse | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  // Load progress từ server
  const loadProgress = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await getUserProgress(DEFAULT_USER_ID);
      setProgressData(data);
    } catch (err: any) {
      setError(err.message || 'Failed to load progress');
      console.error('Error loading progress:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  // Load progress khi component mount
  useEffect(() => {
    loadProgress();
  }, [loadProgress]);

  // Cập nhật progress
  const updateLessonProgress = useCallback(
    async (lessonId: string, status?: ProgressStatus, lastCode?: string) => {
      try {
        await updateProgress({
          userId: DEFAULT_USER_ID,
          lessonId,
          status,
          lastCode
        });
        
        // Reload progress sau khi update
        await loadProgress();
      } catch (err: any) {
        console.error('Error updating progress:', err);
        throw err;
      }
    },
    [loadProgress]
  );

  // Lấy progress của một bài học cụ thể
  const getLessonProgressStatus = useCallback(
    (lessonId: string): ProgressStatus => {
      if (!progressData) return 'not_started';
      
      const lesson = progressData.lessons.find(l => l.lessonId === lessonId);
      return lesson?.status || 'not_started';
    },
    [progressData]
  );

  // Lấy code đã lưu của một bài học
  const getSavedCode = useCallback(
    (lessonId: string): string | undefined => {
      if (!progressData) return undefined;
      
      const lesson = progressData.lessons.find(l => l.lessonId === lessonId);
      return lesson?.lastCode;
    },
    [progressData]
  );

  return {
    progressData,
    loading,
    error,
    loadProgress,
    updateLessonProgress,
    getLessonProgressStatus,
    getSavedCode,
    userId: DEFAULT_USER_ID
  };
};
