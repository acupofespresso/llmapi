import OpenAI from 'openai';
import { createProxyAgent } from './proxy';
import dotenv from 'dotenv';

dotenv.config();

export function createOpenAIClient(): OpenAI {
  const apiKey = process.env.OPENAI_API_KEY;
  
  if (!apiKey) {
    throw new Error('OPENAI_API_KEY 环境变量未设置');
  }

  const baseURL = process.env.OPENAI_BASE_URL || 'https://api.openai.com/v1';
  const proxyAgent = createProxyAgent();
  
  const configuration: any = {
    apiKey,
    baseURL,
    dangerouslyAllowBrowser: false,
  };

  // 如果配置了代理，添加代理配置
  if (proxyAgent) {
    configuration.httpAgent = proxyAgent;
    configuration.httpsAgent = proxyAgent;
  }

  return new OpenAI(configuration);
}
