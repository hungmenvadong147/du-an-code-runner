import { Request, Response } from 'express';
import judge0Service from '../services/judge0.service';
import progressService from '../services/progress.service';
import lessonService from '../services/lesson.service';
import {
  CodeExecutionRequest,
  SubmissionRequest,
  LANGUAGE_IDS,
  TestResult
} from '../types';

/**
 * Controller để chạy code
 */
export const runCode = async (req: Request, res: Response) => {
  try {
    const { code, language, stdin }: CodeExecutionRequest = req.body;

    // Validate input
    if (!code || !language) {
      return res.status(400).json({ error: 'Code and language are required' });
    }

    // Kiểm tra ngôn ngữ có hợp lệ không
    const languageId = LANGUAGE_IDS[language];
    if (!languageId) {
      return res.status(400).json({ error: 'Invalid language' });
    }

    // Thực thi code qua Judge0
    const result = await judge0Service.executeCode(code, languageId, stdin);

    return res.json(result);
  } catch (error: any) {
    console.error('Error in runCode:', error);
    return res.status(500).json({ 
      error: error.message || 'Internal server error' 
    });
  }
};

/**
 * Controller để submit và chấm bài
 */
export const submitCode = async (req: Request, res: Response) => {
  try {
    const { code, language, lessonId, userId }: SubmissionRequest & { userId?: string } = req.body;

    // Validate input
    if (!code || !language || !lessonId) {
      return res.status(400).json({ 
        error: 'Code, language, and lessonId are required' 
      });
    }

    // Tìm bài học
    const lesson = lessonService.getLessonById(lessonId);
    if (!lesson) {
      return res.status(404).json({ error: 'Lesson not found' });
    }

    // Kiểm tra ngôn ngữ
    const languageId = LANGUAGE_IDS[language];
    if (!languageId) {
      return res.status(400).json({ error: 'Invalid language' });
    }

    // Chạy code với từng test case
    const results: TestResult[] = [];
    let passedTests = 0;

    for (let i = 0; i < lesson.testCases.length; i++) {
      const testCase = lesson.testCases[i];
      
      try {
        // Thực thi code với input của test case
        const executionResult = await judge0Service.executeCode(
          code,
          languageId,
          testCase.input
        );

        // So sánh output
        const actualOutput = executionResult.stdout.trim();
        const expectedOutput = testCase.expectedOutput.trim();
        const passed = actualOutput === expectedOutput;

        if (passed) {
          passedTests++;
        }

        results.push({
          testCase: i + 1,
          passed,
          input: testCase.input,
          expectedOutput: testCase.expectedOutput,
          actualOutput: actualOutput,
          error: executionResult.stderr || undefined
        });
      } catch (error: any) {
        // Nếu có lỗi khi chạy test case
        results.push({
          testCase: i + 1,
          passed: false,
          input: testCase.input,
          expectedOutput: testCase.expectedOutput,
          actualOutput: '',
          error: error.message
        });
      }
    }

    const allPassed = passedTests === lesson.testCases.length;

    // Cập nhật progress nếu có userId
    if (userId) {
      if (allPassed) {
        // Đánh dấu completed nếu pass tất cả test
        progressService.markAsCompleted(userId, lessonId);
      } else {
        // Đánh dấu in_progress nếu chưa pass
        progressService.markAsInProgress(userId, lessonId);
      }
      
      // Lưu code
      progressService.updateProgress(userId, lessonId, undefined, code);
    }

    // Trả về kết quả
    return res.json({
      passed: allPassed,
      totalTests: lesson.testCases.length,
      passedTests,
      results
    });
  } catch (error: any) {
    console.error('Error in submitCode:', error);
    return res.status(500).json({ 
      error: error.message || 'Internal server error' 
    });
  }
};

/**
 * Controller để lấy danh sách bài học
 */
export const getLessons = async (req: Request, res: Response) => {
  try {
    const lessons = lessonService.getAllLessons();
    return res.json(lessons);
  } catch (error: any) {
    console.error('Error in getLessons:', error);
    return res.status(500).json({ 
      error: error.message || 'Internal server error' 
    });
  }
};

/**
 * Controller để lấy chi tiết bài học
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
