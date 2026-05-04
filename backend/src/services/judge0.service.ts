import axios, { AxiosInstance } from 'axios';
import {
  Judge0SubmissionRequest,
  Judge0SubmissionResponse,
  Judge0ExecutionResult,
  CodeExecutionResponse
} from '../types';

class Judge0Service {
  private api: AxiosInstance;
  private apiUrl: string;
  private apiKey: string;

  constructor() {
    this.apiUrl = process.env.JUDGE0_API_URL || 'https://judge0-ce.p.rapidapi.com';
    this.apiKey = process.env.JUDGE0_API_KEY || '';

    // Tạo axios instance với cấu hình cho Judge0
    this.api = axios.create({
      baseURL: this.apiUrl,
      headers: {
        'Content-Type': 'application/json',
        ...(this.apiKey && {
          'X-RapidAPI-Key': this.apiKey,
          'X-RapidAPI-Host': 'judge0-ce.p.rapidapi.com'
        })
      }
    });
  }

  /**
   * Submit code để thực thi
   */
  async submitCode(request: Judge0SubmissionRequest): Promise<string> {
    try {
      const response = await this.api.post<Judge0SubmissionResponse>(
        '/submissions?base64_encoded=false&wait=false',
        request
      );
      return response.data.token;
    } catch (error: any) {
      console.error('Error submitting code to Judge0:', error.response?.data || error.message);
      throw new Error('Failed to submit code to Judge0');
    }
  }

  /**
   * Lấy kết quả thực thi code
   */
  async getSubmissionResult(token: string, maxRetries = 10): Promise<Judge0ExecutionResult> {
    let retries = 0;
    
    while (retries < maxRetries) {
      try {
        const response = await this.api.get<Judge0ExecutionResult>(
          `/submissions/${token}?base64_encoded=false`
        );

        const result = response.data;
        
        // Status ID:
        // 1: In Queue
        // 2: Processing
        // 3: Accepted
        // 4: Wrong Answer
        // 5: Time Limit Exceeded
        // 6: Compilation Error
        // 11: Runtime Error
        // 13: Internal Error
        
        if (result.status.id === 1 || result.status.id === 2) {
          // Vẫn đang xử lý, đợi 1 giây rồi thử lại
          await this.sleep(1000);
          retries++;
          continue;
        }

        // Đã có kết quả
        return result;
      } catch (error: any) {
        console.error('Error getting submission result:', error.response?.data || error.message);
        throw new Error('Failed to get submission result from Judge0');
      }
    }

    throw new Error('Timeout waiting for code execution');
  }

  /**
   * Thực thi code và trả về kết quả (wrapper method)
   */
  async executeCode(
    sourceCode: string,
    languageId: number,
    stdin?: string
  ): Promise<CodeExecutionResponse> {
    // Submit code
    const token = await this.submitCode({
      source_code: sourceCode,
      language_id: languageId,
      stdin: stdin || ''
    });

    // Lấy kết quả
    const result = await this.getSubmissionResult(token);

    // Format kết quả
    return this.formatResult(result);
  }

  /**
   * Format kết quả từ Judge0 sang format của app
   */
  private formatResult(result: Judge0ExecutionResult): CodeExecutionResponse {
    let stdout = result.stdout || '';
    let stderr = result.stderr || result.compile_output || result.message || '';

    // Trim whitespace
    stdout = stdout.trim();
    stderr = stderr.trim();

    return {
      stdout,
      stderr,
      status: result.status.description,
      time: result.time ? `${result.time}s` : 'N/A',
      memory: result.memory ? `${result.memory} KB` : 'N/A'
    };
  }

  /**
   * Helper function để sleep
   */
  private sleep(ms: number): Promise<void> {
    return new Promise(resolve => setTimeout(resolve, ms));
  }
}

export default new Judge0Service();
