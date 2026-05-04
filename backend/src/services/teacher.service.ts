import progressService from './progress.service';
import lessonService from './lesson.service';
import { StudentProgress, TeacherAnalytics } from '../types';

/**
 * Service cho teacher dashboard
 */
class TeacherService {
  /**
   * Lấy danh sách tất cả students và progress của họ
   */
  getAllStudentsProgress(): StudentProgress[] {
    // Giả sử chúng ta có danh sách users (trong thực tế sẽ lấy từ database)
    // Tạm thời hardcode một số users để demo
    const studentIds = ['guest', 'student1', 'student2', 'student3'];
    
    const studentsProgress: StudentProgress[] = studentIds.map(userId => {
      const progress = progressService.getUserProgress(userId);
      
      return {
        userId: progress.userId,
        userName: userId === 'guest' ? 'Guest User' : `Student ${userId}`,
        totalLessons: progress.totalLessons,
        completedLessons: progress.completedLessons,
        inProgressLessons: progress.lessons.filter(l => l.status === 'in_progress').length,
        progressPercentage: progress.progressPercentage,
        lastActivity: this.getLastActivity(progress.lessons),
        lessons: progress.lessons
      };
    });

    return studentsProgress;
  }

  /**
   * Lấy progress của một student cụ thể
   */
  getStudentProgress(userId: string): StudentProgress {
    const progress = progressService.getUserProgress(userId);
    
    return {
      userId: progress.userId,
      userName: userId === 'guest' ? 'Guest User' : `Student ${userId}`,
      totalLessons: progress.totalLessons,
      completedLessons: progress.completedLessons,
      inProgressLessons: progress.lessons.filter(l => l.status === 'in_progress').length,
      progressPercentage: progress.progressPercentage,
      lastActivity: this.getLastActivity(progress.lessons),
      lessons: progress.lessons
    };
  }

  /**
   * Lấy thống kê tổng quan
   */
  getAnalytics(): TeacherAnalytics {
    const studentsProgress = this.getAllStudentsProgress();
    const allLessons = lessonService.getAllLessons();

    // Tính average completion
    const totalCompletion = studentsProgress.reduce(
      (sum, student) => sum + student.progressPercentage,
      0
    );
    const averageCompletion = studentsProgress.length > 0
      ? Math.round(totalCompletion / studentsProgress.length)
      : 0;

    // Tìm bài học khó nhất (nhiều người chưa hoàn thành)
    const lessonStats = new Map<string, { completed: number; total: number }>();
    
    studentsProgress.forEach(student => {
      student.lessons.forEach(lesson => {
        const stats = lessonStats.get(lesson.lessonId) || { completed: 0, total: 0 };
        stats.total++;
        if (lesson.status === 'completed') {
          stats.completed++;
        }
        lessonStats.set(lesson.lessonId, stats);
      });
    });

    const difficultLessons = Array.from(lessonStats.entries())
      .map(([lessonId, stats]) => {
        const lesson = allLessons.find(l => l.id === lessonId);
        const successRate = stats.total > 0
          ? Math.round((stats.completed / stats.total) * 100)
          : 0;
        
        return {
          lessonId,
          lessonTitle: lesson?.title || 'Unknown',
          failCount: stats.total - stats.completed,
          successRate
        };
      })
      .sort((a, b) => a.successRate - b.successRate)
      .slice(0, 5); // Top 5 khó nhất

    return {
      totalStudents: studentsProgress.length,
      totalLessons: allLessons.length,
      averageCompletion,
      difficultLessons
    };
  }

  /**
   * Lấy thời gian hoạt động cuối cùng
   */
  private getLastActivity(lessons: any[]): Date | undefined {
    if (lessons.length === 0) return undefined;
    
    const dates = lessons
      .map(l => new Date(l.updatedAt))
      .filter(d => !isNaN(d.getTime()));
    
    if (dates.length === 0) return undefined;
    
    return new Date(Math.max(...dates.map(d => d.getTime())));
  }

  /**
   * Lấy code đã submit của student cho một bài học
   */
  getStudentSubmission(userId: string, lessonId: string): string | null {
    const progress = progressService.getLessonProgress(userId, lessonId);
    return progress?.lastCode || null;
  }
}

export default new TeacherService();
