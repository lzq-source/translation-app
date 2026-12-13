<!-- App.vue -->
<template>
  <div class="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 flex flex-col">
    <!-- 顶部导航 -->
    <header class="bg-white/80 backdrop-blur-sm border-b border-slate-100 shadow-sm sticky top-0 z-10 transition-all duration-300">
      <div class="max-w-6xl mx-auto px-4 sm:px-6 py-4 flex justify-center">
        <h1 class="text-xl font-bold text-slate-800 flex items-center gap-2 group">
          <span class="w-6 h-6 rounded-full bg-gradient-to-br from-purple-600 to-indigo-600 flex items-center justify-center text-white shadow-md group-hover:shadow-lg transition-all duration-300 transform group-hover:scale-110">
            <i class="fa fa-language text-xs"></i>
          </span>
          在线翻译工具
        </h1>
      </div>
    </header>

    <!-- 主内容区 -->
    <main class="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 py-8">
      <!-- 翻译卡片 -->
      <div class="bg-white rounded-2xl shadow-md overflow-hidden border border-slate-100 transform transition-all duration-300 hover:shadow-lg">
        <!-- 语言切换栏 -->
        <div class="px-6 py-4 border-b border-slate-100 flex items-center justify-center gap-4 bg-slate-50">
          <span class="text-sm font-medium text-slate-600 transition-colors duration-200 hover:text-purple-600 cursor-default">
            {{ fromLang === 'zh-CN' ? '中文' : 'English' }}
          </span>
          
          <!-- 核心切换按钮 -->
          <!-- 语言切换按钮（双向箭头） -->
          <button 
            @click="switchTranslation"
            class="px-3 py-2 rounded-lg bg-white border border-slate-200 shadow-sm 
                  hover:shadow hover:border-primary/30 text-slate-700 hover:text-primary 
                  flex items-center gap-2 transition-all duration-300"
            title="切换翻译方向"
          >
            <i class="fa fa-exchange text-primary"></i>
            <span class="text-sm hidden sm:inline">切换语言</span>
          </button>
          <span class="text-sm font-medium text-slate-600 transition-colors duration-200 hover:text-purple-600 cursor-default">
            {{ toLang === 'zh-CN' ? '中文' : 'English' }}
          </span>
        </div>

        <!-- 翻译内容区（横向布局） -->
        <div class="flex flex-col md:flex-row p-0">
          <!-- 输入区域 -->
          <div class="w-full md:w-1/2 p-6 border-b md:border-b-0 md:border-r border-slate-100 transition-all duration-200 hover:bg-slate-50/50">
            <label class="block text-sm font-medium text-slate-700 mb-3">
              {{ fromLang === 'zh-CN' ? '请输入中文' : 'Enter English' }}
            </label>
            <TranslationInput 
              v-model="sourceText" 
              :placeholder="fromLang === 'zh-CN' ? '输入需要翻译的内容...' : 'Type something to translate...'"
              @clear="handleClear"
              @translate="handleTranslate"
            />
          </div>

          <!-- 结果区域 -->
          <div class="w-full md:w-1/2 p-6 transition-all duration-200 hover:bg-slate-50/50">
            <label class="block text-sm font-medium text-slate-700 mb-3">
              {{ toLang === 'zh-CN' ? '翻译结果' : 'Translation Result' }}
            </label>
            <TranslationResult 
              v-model="resultText" 
              :placeholder="toLang === 'zh-CN' ? '翻译结果将显示在这里...' : 'Translation will appear here...'"
              :toLang="toLang"
              @copy="handleCopy"
            />
          </div>
        </div>

        <!-- 操作按钮区 -->
        <div class="bg-slate-50 px-6 py-4 border-t border-slate-100 flex justify-center gap-3">
          <button 
            @click="handleTranslate"
            :disabled="isLoading || !sourceText.trim()"
            class="px-6 py-2.5 rounded-lg bg-purple-600 hover:bg-purple-700 text-white text-sm font-medium shadow-sm hover:shadow transition-all duration-300 flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed transform hover:-translate-y-0.5 active:translate-y-0"
          >
            <span v-if="isLoading">
              <i class="fa fa-spinner fa-spin text-xs"></i> 翻译中
            </span>
            <span v-else>
              <i class="fa fa-language text-xs"></i> 翻译
            </span>
          </button>
          
          <button 
            @click="handleClear"
            class="px-6 py-2.5 rounded-lg bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 text-sm font-medium shadow-sm hover:shadow transition-all duration-300 transform hover:-translate-y-0.5 active:translate-y-0"
          >
            <i class="fa fa-trash-o text-xs"></i> 清空
          </button>
        </div>
      </div>

      <!-- 状态提示 -->
      <div 
        v-if="statusMessage"
        class="mt-4 px-4 py-2.5 rounded-lg text-sm flex items-center gap-2 max-w-md mx-auto transition-all duration-300 transform translate-y-0 opacity-100"
        :class="statusType === 'error' 
          ? 'bg-red-50 text-red-600 border border-red-100' 
          : 'bg-green-50 text-green-600 border border-green-100'"
      >
        <i v-if="statusType === 'error'" class="fa fa-exclamation-circle"></i>
        <i v-else class="fa fa-check-circle"></i>
        <span>{{ statusMessage }}</span>
      </div>
    </main>

    <!-- 页脚 -->
    <footer class="py-4 text-center text-slate-500 text-xs border-t border-slate-100 mt-8 bg-white/80 backdrop-blur-sm">
      <p>中英互译工具 © 2025 | 简洁高效的翻译体验</p>
    </footer>
  </div>
</template>

<script>
import { ref } from 'vue';
import TranslationInput from './components/TranslationInput.vue';
import TranslationResult from './components/TranslationResult.vue';
import { translateText } from './services/translationService';
import { copyText } from './utils/clipboard';

export default {
  components: {
    TranslationInput,
    TranslationResult
  },
  setup() {
    // 状态管理
    const sourceText = ref('');
    const resultText = ref('');
    const isLoading = ref(false);
    const statusMessage = ref('');
    const statusType = ref('');
    const fromLang = ref('zh-CN');
    const toLang = ref('en');

    // 切换翻译方向
    const switchTranslation = () => {
      // 交换语言
      const tempLang = fromLang.value;
      fromLang.value = toLang.value;
      toLang.value = tempLang;

      // 交换文本
      const tempText = sourceText.value;
      sourceText.value = resultText.value;
      resultText.value = tempText;

      // 提示
      statusType.value = 'success';
      statusMessage.value = `已切换为 ${fromLang.value === 'zh-CN' ? '中→英' : '英→中'}`;
      setTimeout(() => statusMessage.value = '', 1500);
    };

    // 翻译处理
    const handleTranslate = async () => {
      if (!sourceText.value.trim()) {
        statusType.value = 'error';
        statusMessage.value = '请输入需要翻译的内容';
        setTimeout(() => statusMessage.value = '', 2000);
        return;
      }

      isLoading.value = true;
      statusMessage.value = '';

      try {
        const result = await translateText(sourceText.value, fromLang.value, toLang.value);
        resultText.value = result;
        statusType.value = 'success';
        statusMessage.value = '翻译成功';
      } catch (error) {
        resultText.value = '';
        statusType.value = 'error';
        statusMessage.value = `翻译失败: ${error.message}`;
      } finally {
        isLoading.value = false;
        setTimeout(() => statusMessage.value = '', 3000);
      }
    };

    // 清空内容
    const handleClear = () => {
      sourceText.value = '';
      resultText.value = '';
      statusMessage.value = '';
    };

    // 复制结果
    const handleCopy = () => {
      if (resultText.value) {
        copyText(resultText.value);
        statusType.value = 'success';
        statusMessage.value = '已复制到剪贴板';
        setTimeout(() => statusMessage.value = '', 2000);
      }
    };

    return {
      sourceText,
      resultText,
      isLoading,
      statusMessage,
      statusType,
      fromLang,
      toLang,
      switchTranslation,
      handleTranslate,
      handleClear,
      handleCopy
    };
  }
};
</script>