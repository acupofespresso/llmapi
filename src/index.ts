import { LLMService } from './services/llmService';
import { createProxyAgent } from './config/proxy';

async function main() {
  try {
    console.log('🚀 启动LLM API服务...\n');

    // 检查代理配置
    const proxyAgent = createProxyAgent();
    if (proxyAgent) {
      console.log('✅ 代理配置成功');
    } else {
      console.log('ℹ️  未配置代理，将直接连接');
    }

    // 创建LLM服务实例
    const llmService = new LLMService();
    console.log('✅ OpenAI客户端初始化成功\n');

    // 示例1: 简单文本生成
    console.log('📝 示例1: 简单文本生成');
    console.log('问题: 请介绍一下人工智能的发展历史');
    
    const response1 = await llmService.generateText(
      '请介绍一下人工智能的发展历史',
      { model: process.env.OPENAI_MODEL, temperature: 0.7, maxTokens: 500 }
    );
    console.log('回答:', response1);
    console.log('---\n');

    // 示例2: 流式聊天
    console.log('🔄 示例2: 流式聊天');
    console.log('问题: 请简单介绍一下自己，用中文回答，大约50字。');
    
    await llmService.streamChat(
      [{ role: 'user', content: '请简单介绍一下自己，用中文回答，大约50字。' }],
      {
        onChunk: (chunk) => {
          process.stdout.write(chunk);
        },
        onComplete: (fullResponse) => {
          console.log('\n\n✅ 流式聊天完成！');
          console.log(`📊 响应总长度: ${fullResponse.length} 字符`);
        },
        onError: (error) => {
          console.error('❌ 流式聊天出错:', error.message);
        }
      }
    );

    console.log('\n🎉 所有示例执行完成！');

  } catch (error) {
    console.error('❌ 程序执行失败:', error);
    process.exit(1);
  }
}

// 如果直接运行此文件，执行main函数
if (require.main === module) {
  main();
}

export { LLMService };

