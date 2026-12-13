const express = require('express');
const axios = require('axios');
const md5 = require('md5');
const cors = require('cors');
const app = express();
const port = 3000;

// 中间件
app.use(cors());
app.use(express.json());

// 百度翻译API配置 - 替换为你的实际信息
const APP_ID = process.env.BAIDU_APP_ID;
const SECRET_KEY = process.env.BAIDU_SECRET_KEY;
const API_URL = 'https://fanyi-api.baidu.com/api/trans/vip/translate';

/**
 * 生成百度翻译API签名
 */
const generateSign = (text) => {
  const salt = Date.now();
  const sign = md5(APP_ID + text + salt + SECRET_KEY);
  return { sign, salt };
};

/**
 * 翻译接口 - 作为前端和百度API之间的代理
 */
app.post('/translate', async (req, res) => {
  try {
    const { text, from, to } = req.body;
    
    if (!text) {
      return res.status(400).json({
        success: false,
        message: '请输入要翻译的文本'
      });
    }
    
    // 映射语言代码
    const langMap = {
      'zh-CN': 'zh',
      'en': 'en'
    };
    
    const fromLang = langMap[from] || from;
    const toLang = langMap[to] || to;
    
    // 生成签名
    const { sign, salt } = generateSign(text);
    
    // 调用百度翻译API
    const response = await axios.get(API_URL, {
      params: {
        q: text,
        from: fromLang,
        to: toLang,
        appid: APP_ID,
        salt: salt,
        sign: sign
      }
    });
    
    // 处理百度API响应
    if (response.data.error_code) {
      const errorMsg = {
        '52001': '请求超时，请重试',
        '52002': '系统错误，请重试',
        '52003': '未授权用户，请检查APP ID和密钥',
        '54000': '必填参数为空，请检查参数',
        '54001': '签名错误，请检查密钥',
        '54003': '访问频率受限，请稍后再试',
        '54004': '账户余额不足，请充值',
        '54005': '长query请求频繁，请稍后再试'
      };
      
      return res.status(500).json({
        success: false,
        message: errorMsg[response.data.error_code] || response.data.error_msg || '翻译失败'
      });
    }
    
    // 返回翻译结果
    res.json({
      success: true,
      result: response.data.trans_result?.[0]?.dst || '翻译结果为空'
    });
    
  } catch (error) {
    console.error('翻译请求出错:', error);
    res.status(500).json({
      success: false,
      message: '翻译服务暂时不可用，请稍后重试'
    });
  }
});

// 启动服务器
app.listen(port, () => {
  console.log(`翻译代理服务运行在 http://localhost:${port}`);
});
