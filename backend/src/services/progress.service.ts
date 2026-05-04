import { Progress, ProgressStatus, UserProgressResponse } from '../types';
import { lessons } from '../data/lessons';
import * as fs from 'fs';
import * as path from 'path';

/**
 * Service để quản lý tiến trình học của user
 * Sử dụng JSON file để lưu trữ (có thể thay bằng database sau)
 */
class ProgressService {
  private progressFilePath: string;
  private progressData: Map<string, Progress[]>;

  constructor() {
    // Đường dẫn file lưu progress
    this.progressFilePath = path.join(__dirname, '../../data/progress.json');
    this.progressData = new Map();
    this.loadProgressData();
  }

  /**
   * Load dữ liệu progress từ file
   */
  private loadProgressData(): void {
    try {
      if (fs.existsSync(this.progressFilePath)) {
        const data = fs.readFileSync(this.progressFilePath, 'utf-8');
        const parsed = JSON.parse(data);
        
        // Convert object to Map
        Object.keys(parsed).forEach(userId => {
          this.progressData.set(userId, parsed[userId]);
        });
        
        console.log('✅ Progress data loaded successfully');
      } else {
        console.log('📝 No existing progress data, starting fresh');
        this.saveProgressData();
      }
    } catch (error) {
      console.error('Error loading progress data:', error);
      this.progressData = new Map();
    }
  }

  /**
   * Lưu dữ liệu progress vào file
   */
  private saveProgressData(): void {
    try {
      // Tạo thư mục nếu chưa có
      const dir = path.dirname(this.progressFilePath);
      if (!fs.existsSync(dir)) {
        fs.mkdirSync(dir, { recursive: true });
      }

      // Convert Map to object
      const dataToSave: Record<string, Progress[]> = {};
      this.progressData.forEach((value, key) => {
        dataToSave[key] = value;
      });

      fs.writeFileSync(
        this.progressFilePath,
        JSON.stringify(dataToSave, null, 2),
        'utf-8'
      );
    } catch (error) {
      console.error('Error saving progress data:', error);
    }
  }

  /**
   * Lấy toàn bộ tiến trình của user
   */
  getUserProgress(userId: string): UserProgressResponse {
    let userProgress = this.progressData.get(userId) || [];

    // Nếu user chưa có progress, khởi tạo cho tất cả bài học
    if (userProgress.length === 0) {
      userProgress = lessons.map(lesson => ({
        userId,
        lessonId: lesson.id,
        status: 'not_started' as ProgressStatus,
        updatedAt: new Date()
      }));
      this.progressData.set(userId, userProgress);
      this.saveProgressData();
    }

    // Tính toán thống kê
    const totalLessons = lessons.length;
    const completedLessons = userProgress.filter(
      p => p.status === 'completed'
    ).length;
    const progressPercentage = Math.round(
      (completedLessons / totalLessons) * 100
    );

    return {
      userId,
      totalLessons,
      completedLessons,
      progressPercentage,
      lessons: userProgress
    };
  }

  /**
   * Cập nhật tiến trình của một bài học
   */
  updateProgress(
    userId: string,
    lessonId: string,
    status?: ProgressStatus,
    lastCode?: string
  ): Progress {
    let userProgress = this.progressData.get(userId) || [];

    // Tìm progress của bài học
    let lessonProgress = userProgress.find(p => p.lessonId === lessonId);

    if (lessonProgress) {
      // Cập nhật progress hiện có
      if (status) {
        lessonProgress.status = status;
      }
      if (lastCode !== undefined) {
        lessonProgress.lastCode = lastCode;
      }
      lessonProgress.updatedAt = new Date();
    } else {
      // Tạo progress mới
      lessonProgress = {
        userId,
        lessonId,
        status: status || 'in_progress',
        lastCode,
        updatedAt: new Date()
      };
      userProgress.push(lessonProgress);
    }

    // Lưu lại
    this.progressData.set(userId, userProgress);
    this.saveProgressData();

    return lessonProgress;
  }

  /**
   * Lấy progress của một bài học cụ thể
   */
  getLessonProgress(userId: string, lessonId: string): Progress | null {
    const userProgress = this.progressData.get(userId) || [];
    return userProgress.find(p => p.lessonId === lessonId) || null;
  }

  /**
   * Đánh dấu bài học là đã hoàn thành
   */
  markAsCompleted(userId: string, lessonId: string): Progress {
    return this.updateProgress(userId, lessonId, 'completed');
  }

  /**
   * Đánh dấu bài học là đang học
   */
  markAsInProgress(userId: string, lessonId: string): Progress {
    const progress = this.getLessonProgress(userId, lessonId);
    
    // Chỉ cập nhật nếu chưa completed
    if (!progress || progress.status !== 'completed') {
      return this.updateProgress(userId, lessonId, 'in_progress');
    }
    
    return progress;
  }

  /**
   * Lấy bài học tiếp theo chưa hoàn thành
   */
  getNextLesson(userId: string): string | null {
    const userProgress = this.progressData.get(userId) || [];
    
    // Tìm bài học đầu tiên chưa completed
    for (const lesson of lessons) {
      const progress = userProgress.find(p => p.lessonId === lesson.id);
      if (!progress || progress.status !== 'completed') {
        return lesson.id;
      }
    }
    
    return null; // Đã hoàn thành tất cả
  }

  /**
   * Reset progress của user (để test)
   */
  resetUserProgress(userId: string): void {
    this.progressData.delete(userId);
    this.saveProgressData();
  }
}

export default new ProgressService();
