import Cerebras from '@cerebras/cerebras_cloud_sdk';
import type { ChatMessage } from '../types';

const cerebras = new Cerebras();

export const cerebrasService = {
  name: 'cerebras',
  async chat(messages: ChatMessage[]) {
    const chatCompletion = await cerebras.chat.completions.create({
      messages: messages as any,
      model: 'zai-glm-4.6',
      stream: true,
      max_completion_tokens: 40960,
      temperature: 0.6,
      top_p: 0.95
    });

    return (async function* () {
      for await (const chunk of chatCompletion as any) {
        yield chunk.choices[0]?.delta?.content || '';
      }
    })();
  }
};