import { Request, Response } from 'express';
import teacherService from '../services/teacher.service';

/**
 * Lấy danh sách tất cả students và progress
 */
export const getAllStudentsProgress = async (req: Request, res: Response) => {
  try {
    const studentsProgress = teacherService.getAllStudentsProgress();
    return res.json(studentsProgress);
  } catch (error: any) {
    console.error('Error in getAllStudentsProgress:', error);
    return res.status(500).json({
      error: error.message || 'Internal server error'
    });
  }
};

/**
 * Lấy progress của một student
 */
export const getStudentProgress = async (req: Request, res: Response) => {
  try {
    const { userId } = req.params;

    if (!userId) {
      return res.status(400).json({ error: 'userId is required' });
    }

    const studentProgress = teacherService.getStudentProgress(userId);
    return res.json(studentProgress);
  } catch (error: any) {
    console.error('Error in getStudentProgress:', error);
    return res.status(500).json({
      error: error.message || 'Internal server error'
    });
  }
};

/**
 * Lấy analytics tổng quan
 */
export const getAnalytics = async (req: Request, res: Response) => {
  try {
    const analytics = teacherService.getAnalytics();
    return res.json(analytics);
  } catch (error: any) {
    console.error('Error in getAnalytics:', error);
    return res.status(500).json({
      error: error.message || 'Internal server error'
    });
  }
};

/**
 * Lấy code đã submit của student
 */
export const getStudentSubmission = async (req: Request, res: Response) => {
  try {
    const { userId, lessonId } = req.params;

    if (!userId || !lessonId) {
      return res.status(400).json({
        error: 'userId and lessonId are required'
      });
    }

    const code = teacherService.getStudentSubmission(userId, lessonId);

    if (!code) {
      return res.status(404).json({
        error: 'No submission found'
      });
    }

    return res.json({ code });
  } catch (error: any) {
    console.error('Error in getStudentSubmission:', error);
    return res.status(500).json({
      error: error.message || 'Internal server error'
    });
  }
};
