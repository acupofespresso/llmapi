import { HttpsProxyAgent } from 'https-proxy-agent';
import dotenv from 'dotenv';

dotenv.config();

export interface ProxyConfig {
  host: string;
  port: number;
  username?: string;
  password?: string;
}

export function getProxyConfig(): ProxyConfig | null {
  // 优先使用环境变量中的代理配置
  const httpsProxy = process.env.HTTPS_PROXY || process.env.HTTP_PROXY;
  
  if (httpsProxy) {
    try {
      const url = new URL(httpsProxy);
      return {
        host: url.hostname,
        port: parseInt(url.port) || 80,
        username: url.username || undefined,
        password: url.password || undefined
      };
    } catch (error) {
      console.warn('无效的代理URL格式:', httpsProxy);
    }
  }

  // 如果没有环境变量，使用单独的配置
  const host = process.env.PROXY_HOST;
  const port = process.env.PROXY_PORT;
  
  if (host && port) {
    return {
      host,
      port: parseInt(port),
      username: process.env.PROXY_USERNAME || undefined,
      password: process.env.PROXY_PASSWORD || undefined
    };
  }

  return null;
}

export function createProxyAgent(): HttpsProxyAgent<any> | null {
  const config = getProxyConfig();
  
  if (!config) {
    console.log('未配置代理，将直接连接');
    return null;
  }

  const proxyUrl = config.username && config.password
    ? `http://${config.username}:${config.password}@${config.host}:${config.port}`
    : `http://${config.host}:${config.port}`;

  console.log(`使用代理: ${config.host}:${config.port}`);
  
  return new HttpsProxyAgent(proxyUrl);
}
