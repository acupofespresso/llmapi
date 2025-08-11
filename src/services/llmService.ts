import OpenAI from 'openai';
import { createOpenAIClient } from '../config/openai';

export interface ChatMessage {
  role: 'system' | 'user' | 'assistant';
  content: string;
}

export interface ChatOptions {
  model?: string;
  temperature?: number;
  maxTokens?: number;
}

export interface StreamChatOptions extends ChatOptions {
  onChunk?: (chunk: string) => void;
  onComplete?: (fullResponse: string) => void;
  onError?: (error: Error) => void;
}

export class LLMService {
  private client: OpenAI;

  constructor() {
    this.client = createOpenAIClient();
  }

  /**
   * 发送聊天消息
   */
  async chat(
    messages: ChatMessage[],
    options: ChatOptions = {}
  ): Promise<string> {
    try {
      const {
        model = process.env.OPENAI_MODEL || 'gpt-3.5-turbo',
        temperature = 0.7,
        maxTokens = 1000
      } = options;

      const response = await this.client.chat.completions.create({
        model,
        messages,
        temperature,
        max_tokens: maxTokens,
        stream: false
      });

      return response.choices[0]?.message?.content || '无响应内容';
    } catch (error) {
      console.error('聊天请求失败:', error);
      throw error;
    }
  }

  /**
   * 流式聊天方法
   */
  async streamChat(
    messages: ChatMessage[],
    options: StreamChatOptions = {}
  ): Promise<void> {
    const { onChunk, onComplete, onError } = options;

    try {
      const {
        model = process.env.OPENAI_MODEL || 'gpt-3.5-turbo',
        temperature = 0.7,
        maxTokens = 1000
      } = options;

      const stream = await this.client.chat.completions.create({
        model,
        messages,
        temperature,
        max_tokens: maxTokens,
        stream: true
      });

      let fullResponse = '';

      for await (const chunk of stream) {
        const content = chunk.choices[0]?.delta?.content || '';
        if (content) {
          fullResponse += content;
          onChunk?.(content);
        }
      }

      onComplete?.(fullResponse);
    } catch (error) {
      console.error('流式聊天请求失败:', error);
      if (onError) {
        onError(error as Error);
      }
      throw error;
    }
  }

  /**
   * 简单的文本生成
   */
  async generateText(prompt: string, options: ChatOptions = {}): Promise<string> {
    const messages: ChatMessage[] = [
      { role: 'user', content: prompt }
    ];

    return this.chat(messages, options);
  }
}
