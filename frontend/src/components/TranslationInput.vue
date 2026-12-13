<!-- TranslationInput.vue -->
<template>
  <div class="relative group">
    <!-- 翻译输入区域 -->
    <textarea 
      v-model="text"
      class="w-full h-36 p-4 rounded-lg border border-slate-200 
             focus:border-blue-400 focus:ring-1 focus:ring-blue-300 
             outline-none resize-none transition-all duration-200 
             placeholder:text-slate-300 text-slate-800 group-hover:border-blue-200"
      :placeholder="placeholder"
      @input="handleInput"
      @keydown.ctrl.enter="handleTranslate"
    ></textarea>
    
    <!-- 清空按钮 -->
    <button 
      v-if="text"
      @click="$emit('clear')"
      class="absolute top-3 right-3 w-8 h-8 rounded-full bg-white border border-slate-200 
             shadow-sm hover:shadow hover:border-slate-300 text-slate-500 hover:text-red-500 
             flex items-center justify-center transition-all duration-300 
             transform hover:scale-110 active:scale-95"
      title="清空"
    >
      <i class="fa fa-times"></i>
    </button>
    
    <!-- 字符计数 -->
    <div class="absolute bottom-3 right-3 text-xs text-slate-400 transition-opacity duration-200">
      {{ text.length }} 字符
    </div>
  </div>
</template>

<script>
import { ref, watch } from 'vue';

export default {
  props: {
    modelValue: { 
      type: String, 
      default: '' 
    },
    placeholder: { 
      type: String, 
      default: '' 
    }
  },
  emits: ['update:modelValue', 'text-change', 'clear', 'translate'],
  setup(props, { emit }) {
    // 响应式存储输入内容
    const text = ref(props.modelValue);

    // 监听输入变化，同步到父组件
    watch(
      text, 
      (newVal) => {
        emit('update:modelValue', newVal);
        emit('text-change', newVal.length);
      }
    );

    // 监听父组件值变化，同步到内部
    watch(
      () => props.modelValue, 
      (newVal) => {
        text.value = newVal;
      }
    );

    // 输入事件处理
    const handleInput = () => {
      emit('text-change', text.value.length);
    };

    // 翻译事件处理（Ctrl+Enter触发）
    const handleTranslate = () => {
      emit('translate');
    };

    return { 
      text, 
      handleInput, 
      handleTranslate 
    };
  }
};
</script>