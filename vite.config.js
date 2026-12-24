import { defineConfig } from 'vite'
import { viteSingleFile } from 'vite-plugin-singlefile'

// 把依赖、异步控件和样式打进同一个文件，演示时可直接打开 dist/index.html。
export default defineConfig({
  plugins: [viteSingleFile()],
  build: {
    rollupOptions: {
      onwarn(warning, warn) {
        // 纯浏览器入口，Ant Design 标记的 React 客户端组件无需再区分运行环境。
        if (warning.code === 'MODULE_LEVEL_DIRECTIVE' && warning.message.includes('"use client"')) return
        warn(warning)
      },
    },
  },
})
