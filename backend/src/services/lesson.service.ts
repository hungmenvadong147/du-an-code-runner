import { Lesson, CreateLessonRequest, UpdateLessonRequest } from '../types';
import { lessons as defaultLessons } from '../data/lessons';
import * as fs from 'fs';
import * as path from 'path';

/**
 * Service để quản lý lessons (dynamic)
 */
class LessonService {
  private lessonsFilePath: string;
  private lessons: Lesson[];

  constructor() {
    this.lessonsFilePath = path.join(__dirname, '../../data/lessons.json');
    this.lessons = [];
    this.loadLessons();
  }

  /**
   * Load lessons từ file
   */
  private loadLessons(): void {
    try {
      if (fs.existsSync(this.lessonsFilePath)) {
        const data = fs.readFileSync(this.lessonsFilePath, 'utf-8');
        this.lessons = JSON.parse(data);
        console.log('✅ Lessons loaded successfully');
      } else {
        // Khởi tạo với default lessons
        console.log('📝 Initializing with default lessons');
        this.lessons = defaultLessons.map(lesson => ({
          ...lesson,
          createdBy: 'system',
          createdAt: new Date(),
          updatedAt: new Date()
        }));
        this.saveLessons();
      }
    } catch (error) {
      console.error('Error loading lessons:', error);
      this.lessons = defaultLessons;
    }
  }

  /**
   * Lưu lessons vào file
   */
  private saveLessons(): void {
    try {
      const dir = path.dirname(this.lessonsFilePath);
      if (!fs.existsSync(dir)) {
        fs.mkdirSync(dir, { recursive: true });
      }

      fs.writeFileSync(
        this.lessonsFilePath,
        JSON.stringify(this.lessons, null, 2),
        'utf-8'
      );
    } catch (error) {
      console.error('Error saving lessons:', error);
    }
  }

  /**
   * Lấy tất cả lessons
   */
  getAllLessons(): Lesson[] {
    return this.lessons;
  }

  /**
   * Lấy lesson theo ID
   */
  getLessonById(id: string): Lesson | null {
    return this.lessons.find(l => l.id === id) || null;
  }

  /**
   * Lấy lessons theo courseId
   */
  getLessonsByCourse(courseId: string): Lesson[] {
    return this.lessons.filter(l => l.courseId === courseId);
  }

  /**
   * Tạo lesson mới
   */
  createLesson(request: CreateLessonRequest): Lesson {
    const newLesson: Lesson = {
      id: Date.now().toString(),
      courseId: request.courseId,
      title: request.title,
      description: request.description,
      content: request.content,
      exampleCode: request.exampleCode,
      testCases: request.testCases,
      createdBy: request.createdBy,
      createdAt: new Date(),
      updatedAt: new Date()
    };

    this.lessons.push(newLesson);
    this.saveLessons();

    return newLesson;
  }

  /**
   * Cập nhật lesson
   */
  updateLesson(id: string, updates: UpdateLessonRequest): Lesson | null {
    const index = this.lessons.findIndex(l => l.id === id);
    
    if (index === -1) {
      return null;
    }

    // Merge exampleCode nếu có - đảm bảo tất cả fields đều có giá trị
    const mergedExampleCode = updates.exampleCode ? {
      javascript: updates.exampleCode.javascript ?? this.lessons[index].exampleCode.javascript,
      python: updates.exampleCode.python ?? this.lessons[index].exampleCode.python,
      cpp: updates.exampleCode.cpp ?? this.lessons[index].exampleCode.cpp
    } : this.lessons[index].exampleCode;

    this.lessons[index] = {
      ...this.lessons[index],
      ...updates,
      exampleCode: mergedExampleCode,
      updatedAt: new Date()
    };

    this.saveLessons();
    return this.lessons[index];
  }

  /**
   * Xóa lesson
   */
  deleteLesson(id: string): boolean {
    const index = this.lessons.findIndex(l => l.id === id);
    
    if (index === -1) {
      return false;
    }

    this.lessons.splice(index, 1);
    this.saveLessons();
    return true;
  }

  /**
   * Lấy lessons của một teacher
   */
  getLessonsByTeacher(teacherId: string): Lesson[] {
    return this.lessons.filter(l => l.createdBy === teacherId);
  }
}

export default new LessonService();
