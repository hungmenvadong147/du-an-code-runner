// Định nghĩa các kiểu dữ liệu cho backend

// Role system
export type UserRole = 'student' | 'teacher' | 'admin';

export interface User {
  id: string;
  name: string;
  email?: string;
  role: UserRole;
}

// Course management
export interface Course {
  id: string;
  title: string;
  description: string;
  createdBy: string; // teacher userId
  createdAt: Date;
  updatedAt: Date;
}

export interface CreateCourseRequest {
  title: string;
  description: string;
  createdBy: string;
}

export interface Lesson {
  courseId?: string; // Optional: link to course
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
  createdBy?: string; // teacher userId
  createdAt?: Date;
  updatedAt?: Date;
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

export interface UpdateLessonRequest {
  title?: string;
  description?: string;
  content?: string;
  exampleCode?: {
    javascript?: string;
    python?: string;
    cpp?: string;
  };
  testCases?: TestCase[];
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

export interface Judge0SubmissionRequest {
  source_code: string;
  language_id: number;
  stdin?: string;
  expected_output?: string;
}

export interface Judge0SubmissionResponse {
  token: string;
}

export interface Judge0ExecutionResult {
  stdout: string | null;
  stderr: string | null;
  compile_output: string | null;
  message: string | null;
  status: {
    id: number;
    description: string;
  };
  time: string | null;
  memory: number | null;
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

export const LANGUAGE_IDS: Record<string, number> = {
  javascript: 63, // Node.js
  python: 71,     // Python 3
  cpp: 54         // C++ (GCC 9.2.0)
};

// Progress tracking types
export type ProgressStatus = 'not_started' | 'in_progress' | 'completed';

export interface Progress {
  userId: string;
  lessonId: string;
  status: ProgressStatus;
  lastCode?: string;
  updatedAt: Date;
}

export interface UpdateProgressRequest {
  userId: string;
  lessonId: string;
  status?: ProgressStatus;
  lastCode?: string;
}

export interface UserProgressResponse {
  userId: string;
  totalLessons: number;
  completedLessons: number;
  progressPercentage: number;
  lessons: Progress[];
}

// Teacher Dashboard types
export interface StudentProgress {
  userId: string;
  userName: string;
  totalLessons: number;
  completedLessons: number;
  inProgressLessons: number;
  progressPercentage: number;
  lastActivity?: Date;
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

export interface StudentSubmission {
  userId: string;
  userName: string;
  lessonId: string;
  lessonTitle: string;
  code: string;
  language: string;
  passed: boolean;
  submittedAt: Date;
}
