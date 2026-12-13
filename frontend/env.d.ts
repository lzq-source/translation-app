/// <reference types="vite/client" />
/// <reference types="vue/macros-global" />

// 声明 Vue 组件类型
declare module '*.vue' {
  import type { DefineComponent } from 'vue'
  const component: DefineComponent<{}, {}, any>
  export default component
}

// 声明自定义模块类型
declare module './services/translationService'
declare module './utils/clipboard'