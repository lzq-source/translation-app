<template>
  <div class="relative group">
    <textarea 
      v-model="text"
      class="w-full min-h-[160px] p-4 rounded-lg border border-slate-200 bg-slate-50
             focus:border-primary focus:ring-2 focus:ring-primary/10 
             outline-none resize-none transition-all duration-300 
             placeholder:text-slate-300 text-slate-800 group-hover:border-primary/30
             shadow-sm hover:shadow"
      :placeholder="placeholder"
      readonly
    ></textarea>
    
    <!-- 复制按钮（带成功动画） -->
    <button 
      v-if="text"
      @click="$emit('copy')"
      class="absolute top-3 right-3 w-9 h-9 rounded-full bg-white border border-slate-200 
             shadow-sm hover:shadow-md hover:border-slate-300 text-slate-500 
             flex items-center justify-center transition-all duration-300"
      :class="copied ? 'text-green-500 scale-125 border-green-200' : 'hover:text-green-500'"
      title="复制"
    >
      <i :class="copied ? 'fa fa-check' : 'fa fa-copy'"></i>
    </button>
    
    <!-- 字符计数 -->
    <div class="absolute bottom-3 right-3 text-xs text-slate-400 transition-opacity duration-200">
      {{ text.length }} {{ toLang === 'zh-CN' ? '字符' : 'chars' }}
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue';

const props = defineProps<{
  modelValue: string;
  placeholder: string;
  toLang: string;
  copied: boolean;
}>();

const emit = defineEmits<{
  (e: 'update:modelValue', value: string): void;
  (e: 'copy'): void;
}>();

const text = ref(props.modelValue);

// 同步父组件值变化
watch(() => props.modelValue, (newVal) => {
  text.value = newVal;
});
</script>