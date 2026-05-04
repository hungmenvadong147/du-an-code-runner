// Định nghĩa các kiểu dữ liệu cho ứng dụng

export interface Lesson {
  id: string;
  title: string;
  description: string;
  content: string;
  exampleCode: {
    javascript: string;
    python: string;
    cpp: string;
  };
  testCases: TestCase[];
}

export interface TestCase {
  input: string;
  expectedOutput: string;
  description: string;
}

export interface CodeExecutionRequest {
  code: string;
  language: string;
  stdin?: string;
}

export interface CodeExecutionResponse {
  stdout: string;
  stderr: string;
  status: string;
  time: string;
  memory: string;
}

export interface SubmissionRequest {
  code: string;
  language: string;
  lessonId: string;
}

export interface SubmissionResponse {
  passed: boolean;
  totalTests: number;
  passedTests: number;
  results: TestResult[];
}

export interface TestResult {
  testCase: number;
  passed: boolean;
  input: string;
  expectedOutput: string;
  actualOutput: string;
  error?: string;
}

export type Language = 'javascript' | 'python' | 'cpp';

export interface LanguageConfig {
  id: number; // Judge0 language ID
  name: string;
  displayName: string;
  defaultCode: string;
}

// Progress tracking types
export type ProgressStatus = 'not_started' | 'in_progress' | 'completed';

export interface Progress {
  userId: string;
  lessonId: string;
  status: ProgressStatus;
  lastCode?: string;
  updatedAt: string;
}

export interface UserProgressResponse {
  userId: string;
  totalLessons: number;
  completedLessons: number;
  progressPercentage: number;
  lessons: Progress[];
}

export interface UpdateProgressRequest {
  userId: string;
  lessonId: string;
  status?: ProgressStatus;
  lastCode?: string;
}

// Teacher Dashboard types
export interface Course {
  id: string;
  title: string;
  description: string;
  createdBy: string;
  createdAt: string;
  updatedAt: string;
}

export interface CreateCourseRequest {
  title: string;
  description: string;
  createdBy: string;
}

export interface CreateLessonRequest {
  courseId?: string;
  title: string;
  description: string;
  content: string;
  exampleCode: {
    javascript: string;
    python: string;
    cpp: string;
  };
  testCases: TestCase[];
  createdBy: string;
}

export interface StudentProgress {
  userId: string;
  userName: string;
  totalLessons: number;
  completedLessons: number;
  inProgressLessons: number;
  progressPercentage: number;
  lastActivity?: string;
  lessons: Progress[];
}

export interface TeacherAnalytics {
  totalStudents: number;
  totalLessons: number;
  averageCompletion: number;
  difficultLessons: Array<{
    lessonId: string;
    lessonTitle: string;
    failCount: number;
    successRate: number;
  }>;
}
