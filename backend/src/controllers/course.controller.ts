import { Request, Response } from 'express';
import courseService from '../services/course.service';
import { CreateCourseRequest } from '../types';

/**
 * Lấy tất cả courses
 */
export const getAllCourses = async (req: Request, res: Response) => {
  try {
    const courses = courseService.getAllCourses();
    return res.json(courses);
  } catch (error: any) {
    console.error('Error in getAllCourses:', error);
    return res.status(500).json({
      error: error.message || 'Internal server error'
    });
  }
};

/**
 * Lấy course theo ID
 */
export const getCourse = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const course = courseService.getCourseById(id);

    if (!course) {
      return res.status(404).json({ error: 'Course not found' });
    }

    return res.json(course);
  } catch (error: any) {
    console.error('Error in getCourse:', error);
    return res.status(500).json({
      error: error.message || 'Internal server error'
    });
  }
};

/**
 * Tạo course mới
 */
export const createCourse = async (req: Request, res: Response) => {
  try {
    const { title, description, createdBy }: CreateCourseRequest = req.body;

    // Validate
    if (!title || !description || !createdBy) {
      return res.status(400).json({
        error: 'title, description, and createdBy are required'
      });
    }

    const newCourse = courseService.createCourse({
      title,
      description,
      createdBy
    });

    return res.status(201).json(newCourse);
  } catch (error: any) {
    console.error('Error in createCourse:', error);
    return res.status(500).json({
      error: error.message || 'Internal server error'
    });
  }
};

/**
 * Cập nhật course
 */
export const updateCourse = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const updates = req.body;

    const updatedCourse = courseService.updateCourse(id, updates);

    if (!updatedCourse) {
      return res.status(404).json({ error: 'Course not found' });
    }

    return res.json(updatedCourse);
  } catch (error: any) {
    console.error('Error in updateCourse:', error);
    return res.status(500).json({
      error: error.message || 'Internal server error'
    });
  }
};

/**
 * Xóa course
 */
export const deleteCourse = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const deleted = courseService.deleteCourse(id);

    if (!deleted) {
      return res.status(404).json({ error: 'Course not found' });
    }

    return res.json({ success: true, message: 'Course deleted successfully' });
  } catch (error: any) {
    console.error('Error in deleteCourse:', error);
    return res.status(500).json({
      error: error.message || 'Internal server error'
    });
  }
};

/**
 * Lấy courses của teacher
 */
export const getTeacherCourses = async (req: Request, res: Response) => {
  try {
    const { teacherId } = req.params;
    const courses = courseService.getCoursesByTeacher(teacherId);
    return res.json(courses);
  } catch (error: any) {
    console.error('Error in getTeacherCourses:', error);
    return res.status(500).json({
      error: error.message || 'Internal server error'
    });
  }
};
