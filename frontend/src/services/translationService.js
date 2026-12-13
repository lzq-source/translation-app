import axios from 'axios';

// 现在我们连接本地后端服务
const API_URL = 'http://localhost:3000/translate';

/**
 * 翻译文本
 * @param {string} text - 要翻译的文本
 * @param {string} from - 源语言
 * @param {string} to - 目标语言
 * @returns {Promise<string>} 翻译结果
 */
export const translateText = async (text, from, to) => {
  if (!text.trim()) {
    throw new Error('请输入要翻译的内容');
  }
  
  try {
    const response = await axios.post(API_URL, {
      text,
      from,
      to
    });
    
    if (!response.data.success) {
      throw new Error(response.data.message || '翻译失败');
    }
    
    return response.data.result;
  } catch (error) {
    console.error('翻译服务错误:', error);
    throw error.response?.data?.message 
      ? new Error(error.response.data.message)
      : new Error('翻译服务请求失败，请稍后重试');
  }
};