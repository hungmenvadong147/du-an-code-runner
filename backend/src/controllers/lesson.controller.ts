import { Request, Response } from 'express';
import lessonService from '../services/lesson.service';
import { CreateLessonRequest, UpdateLessonRequest } from '../types';

/**
 * Lấy tất cả lessons
 */
export const getAllLessons = async (req: Request, res: Response) => {
  try {
    const { courseId } = req.query;

    if (courseId) {
      const lessons = lessonService.getLessonsByCourse(courseId as string);
      return res.json(lessons);
    }

    const lessons = lessonService.getAllLessons();
    return res.json(lessons);
  } catch (error: any) {
    console.error('Error in getAllLessons:', error);
    return res.status(500).json({
      error: error.message || 'Internal server error'
    });
  }
};

/**
 * Lấy lesson theo ID
 */
export const getLesson = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const lesson = lessonService.getLessonById(id);

    if (!lesson) {
      return res.status(404).json({ error: 'Lesson not found' });
    }

    return res.json(lesson);
  } catch (error: any) {
    console.error('Error in getLesson:', error);
    return res.status(500).json({
      error: error.message || 'Internal server error'
    });
  }
};

/**
 * Tạo lesson mới
 */
export const createLesson = async (req: Request, res: Response) => {
  try {
    const request: CreateLessonRequest = req.body;

    // Validate
    if (!request.title || !request.description || !request.content || !request.createdBy) {
      return res.status(400).json({
        error: 'title, description, content, and createdBy are required'
      });
    }

    if (!request.exampleCode || !request.testCases) {
      return res.status(400).json({
        error: 'exampleCode and testCases are required'
      });
    }

    const newLesson = lessonService.createLesson(request);
    return res.status(201).json(newLesson);
  } catch (error: any) {
    console.error('Error in createLesson:', error);
    return res.status(500).json({
      error: error.message || 'Internal server error'
    });
  }
};

/**
 * Cập nhật lesson
 */
export const updateLesson = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const updates: UpdateLessonRequest = req.body;

    const updatedLesson = lessonService.updateLesson(id, updates);

    if (!updatedLesson) {
      return res.status(404).json({ error: 'Lesson not found' });
    }

    return res.json(updatedLesson);
  } catch (error: any) {
    console.error('Error in updateLesson:', error);
    return res.status(500).json({
      error: error.message || 'Internal server error'
    });
  }
};

/**
 * Xóa lesson
 */
export const deleteLesson = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const deleted = lessonService.deleteLesson(id);

    if (!deleted) {
      return res.status(404).json({ error: 'Lesson not found' });
    }

    return res.json({ success: true, message: 'Lesson deleted successfully' });
  } catch (error: any) {
    console.error('Error in deleteLesson:', error);
    return res.status(500).json({
      error: error.message || 'Internal server error'
    });
  }
};
