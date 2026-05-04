import { Router } from 'express';
import { runCode, submitCode, getLessons, getLesson } from '../controllers/code.controller';
import {
  getUserProgress,
  updateProgress,
  getLessonProgress,
  getNextLesson,
  resetProgress
} from '../controllers/progress.controller';
import {
  getAllCourses,
  getCourse,
  createCourse,
  updateCourse,
  deleteCourse,
  getTeacherCourses
} from '../controllers/course.controller';
import {
  getAllLessons,
  getLesson as getLessonById,
  createLesson,
  updateLesson,
  deleteLesson
} from '../controllers/lesson.controller';
import {
  getAllStudentsProgress,
  getStudentProgress,
  getAnalytics,
  getStudentSubmission
} from '../controllers/teacher.controller';

const router = Router();

// Code execution routes
router.post('/run', runCode);
router.post('/submit', submitCode);

// Lesson routes (public - for students)
router.get('/lessons', getLessons);
router.get('/lessons/:id', getLesson);

// Progress tracking routes
router.get('/progress/:userId', getUserProgress);
router.post('/progress/update', updateProgress);
router.get('/progress/:userId/:lessonId', getLessonProgress);
router.get('/progress/:userId/next-lesson', getNextLesson);
router.delete('/progress/:userId/reset', resetProgress);

// ============ Teacher Dashboard Routes ============

// Course management
router.get('/courses', getAllCourses);
router.get('/courses/:id', getCourse);
router.post('/courses/create', createCourse);
router.put('/courses/:id', updateCourse);
router.delete('/courses/:id', deleteCourse);
router.get('/teacher/:teacherId/courses', getTeacherCourses);

// Lesson management (teacher)
router.get('/teacher/lessons', getAllLessons);
router.get('/teacher/lessons/:id', getLessonById);
router.post('/teacher/lessons/create', createLesson);
router.put('/teacher/lessons/:id', updateLesson);
router.delete('/teacher/lessons/:id', deleteLesson);

// Student tracking
router.get('/teacher/students-progress', getAllStudentsProgress);
router.get('/teacher/students/:userId/progress', getStudentProgress);
router.get('/teacher/students/:userId/lessons/:lessonId/submission', getStudentSubmission);

// Analytics
router.get('/teacher/analytics', getAnalytics);

export default router;
