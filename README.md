# LLM API

一个简洁的OpenAI API客户端，支持流式聊天和HTTP代理。

## 功能特性

- ✅ OpenAI API集成
- ✅ 流式聊天支持
- ✅ HTTP/HTTPS代理支持
- ✅ TypeScript支持
- ✅ 环境变量配置

## 安装

```bash
npm install
```

## 配置

创建 `.env` 文件：

```env
# OpenAI配置
OPENAI_API_KEY=your_api_key_here
OPENAI_BASE_URL=https://api.openai.com/v1
OPENAI_MODEL=gpt-3.5-turbo

# 代理配置（可选）
HTTPS_PROXY=http://proxy_host:proxy_port
# 或者使用单独的配置
PROXY_HOST=proxy_host
PROXY_PORT=proxy_port
PROXY_USERNAME=username
PROXY_PASSWORD=password
```

## 使用方法

### 基本聊天

```typescript
import { LLMService } from './src/services/llmService';

const llmService = new LLMService();

// 简单文本生成
const response = await llmService.generateText('你好，请介绍一下自己');
console.log(response);

// 聊天对话
const messages = [
  { role: 'user', content: '什么是人工智能？' }
];
const response = await llmService.chat(messages);
console.log(response);
```

### 流式聊天

```typescript
await llmService.streamChat(
  [{ role: 'user', content: '请简单介绍一下自己' }],
  {
    onChunk: (chunk) => {
      process.stdout.write(chunk); // 实时输出
    },
    onComplete: (fullResponse) => {
      console.log('\n完成！');
    },
    onError: (error) => {
      console.error('错误:', error);
    }
  }
);
```

## 运行

```bash
# 开发模式
npm run dev

# 构建
npm run build

# 生产模式
npm start
```

## 项目结构

```
src/
├── config/
│   ├── openai.ts      # OpenAI客户端配置
│   └── proxy.ts       # 代理配置
├── services/
│   └── llmService.ts  # LLM服务核心逻辑
└── index.ts           # 主入口文件
```

## 依赖

- `openai`: OpenAI官方Node.js客户端
- `https-proxy-agent`: HTTP代理支持
- `dotenv`: 环境变量管理

