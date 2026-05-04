import { Request, Response } from 'express';
import progressService from '../services/progress.service';
import { UpdateProgressRequest } from '../types';

/**
 * Lấy toàn bộ tiến trình của user
 */
export const getUserProgress = async (req: Request, res: Response) => {
  try {
    const { userId } = req.params;

    if (!userId) {
      return res.status(400).json({ error: 'userId is required' });
    }

    const progress = progressService.getUserProgress(userId);
    return res.json(progress);
  } catch (error: any) {
    console.error('Error in getUserProgress:', error);
    return res.status(500).json({
      error: error.message || 'Internal server error'
    });
  }
};

/**
 * Cập nhật tiến trình học
 */
export const updateProgress = async (req: Request, res: Response) => {
  try {
    const { userId, lessonId, status, lastCode }: UpdateProgressRequest = req.body;

    // Validate
    if (!userId || !lessonId) {
      return res.status(400).json({
        error: 'userId and lessonId are required'
      });
    }

    // Validate status nếu có
    if (status && !['not_started', 'in_progress', 'completed'].includes(status)) {
      return res.status(400).json({
        error: 'Invalid status value'
      });
    }

    // Cập nhật progress
    const updatedProgress = progressService.updateProgress(
      userId,
      lessonId,
      status,
      lastCode
    );

    return res.json({
      success: true,
      progress: updatedProgress
    });
  } catch (error: any) {
    console.error('Error in updateProgress:', error);
    return res.status(500).json({
      error: error.message || 'Internal server error'
    });
  }
};

/**
 * Lấy progress của một bài học cụ thể
 */
export const getLessonProgress = async (req: Request, res: Response) => {
  try {
    const { userId, lessonId } = req.params;

    if (!userId || !lessonId) {
      return res.status(400).json({
        error: 'userId and lessonId are required'
      });
    }

    const progress = progressService.getLessonProgress(userId, lessonId);

    if (!progress) {
      return res.status(404).json({
        error: 'Progress not found'
      });
    }

    return res.json(progress);
  } catch (error: any) {
    console.error('Error in getLessonProgress:', error);
    return res.status(500).json({
      error: error.message || 'Internal server error'
    });
  }
};

/**
 * Lấy bài học tiếp theo
 */
export const getNextLesson = async (req: Request, res: Response) => {
  try {
    const { userId } = req.params;

    if (!userId) {
      return res.status(400).json({ error: 'userId is required' });
    }

    const nextLessonId = progressService.getNextLesson(userId);

    if (!nextLessonId) {
      return res.json({
        message: 'All lessons completed!',
        nextLessonId: null
      });
    }

    return res.json({
      nextLessonId
    });
  } catch (error: any) {
    console.error('Error in getNextLesson:', error);
    return res.status(500).json({
      error: error.message || 'Internal server error'
    });
  }
};

/**
 * Reset progress (để test)
 */
export const resetProgress = async (req: Request, res: Response) => {
  try {
    const { userId } = req.params;

    if (!userId) {
      return res.status(400).json({ error: 'userId is required' });
    }

    progressService.resetUserProgress(userId);

    return res.json({
      success: true,
      message: 'Progress reset successfully'
    });
  } catch (error: any) {
    console.error('Error in resetProgress:', error);
    return res.status(500).json({
      error: error.message || 'Internal server error'
    });
  }
};
