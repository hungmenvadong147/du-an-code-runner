import { Course, CreateCourseRequest } from '../types';
import * as fs from 'fs';
import * as path from 'path';

/**
 * Service để quản lý courses
 */
class CourseService {
  private coursesFilePath: string;
  private courses: Course[];

  constructor() {
    this.coursesFilePath = path.join(__dirname, '../../data/courses.json');
    this.courses = [];
    this.loadCourses();
  }

  /**
   * Load courses từ file
   */
  private loadCourses(): void {
    try {
      if (fs.existsSync(this.coursesFilePath)) {
        const data = fs.readFileSync(this.coursesFilePath, 'utf-8');
        this.courses = JSON.parse(data);
        console.log('✅ Courses loaded successfully');
      } else {
        console.log('📝 No existing courses, starting fresh');
        this.saveCourses();
      }
    } catch (error) {
      console.error('Error loading courses:', error);
      this.courses = [];
    }
  }

  /**
   * Lưu courses vào file
   */
  private saveCourses(): void {
    try {
      const dir = path.dirname(this.coursesFilePath);
      if (!fs.existsSync(dir)) {
        fs.mkdirSync(dir, { recursive: true });
      }

      fs.writeFileSync(
        this.coursesFilePath,
        JSON.stringify(this.courses, null, 2),
        'utf-8'
      );
    } catch (error) {
      console.error('Error saving courses:', error);
    }
  }

  /**
   * Lấy tất cả courses
   */
  getAllCourses(): Course[] {
    return this.courses;
  }

  /**
   * Lấy course theo ID
   */
  getCourseById(id: string): Course | null {
    return this.courses.find(c => c.id === id) || null;
  }

  /**
   * Tạo course mới
   */
  createCourse(request: CreateCourseRequest): Course {
    const newCourse: Course = {
      id: Date.now().toString(),
      title: request.title,
      description: request.description,
      createdBy: request.createdBy,
      createdAt: new Date(),
      updatedAt: new Date()
    };

    this.courses.push(newCourse);
    this.saveCourses();

    return newCourse;
  }

  /**
   * Cập nhật course
   */
  updateCourse(
    id: string,
    updates: Partial<Omit<Course, 'id' | 'createdBy' | 'createdAt'>>
  ): Course | null {
    const index = this.courses.findIndex(c => c.id === id);
    
    if (index === -1) {
      return null;
    }

    this.courses[index] = {
      ...this.courses[index],
      ...updates,
      updatedAt: new Date()
    };

    this.saveCourses();
    return this.courses[index];
  }

  /**
   * Xóa course
   */
  deleteCourse(id: string): boolean {
    const index = this.courses.findIndex(c => c.id === id);
    
    if (index === -1) {
      return false;
    }

    this.courses.splice(index, 1);
    this.saveCourses();
    return true;
  }

  /**
   * Lấy courses của một teacher
   */
  getCoursesByTeacher(teacherId: string): Course[] {
    return this.courses.filter(c => c.createdBy === teacherId);
  }
}

export default new CourseService();
