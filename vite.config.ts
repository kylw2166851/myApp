import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { viteMockServe } from 'vite-plugin-mock';
import path from 'path'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    viteMockServe({
      mockPath: 'src/mock', // 指定mock文件目录
      localEnabled: true, // 开发环境启用mock
      logger: true, // 开启日志，方便排查
      // prodEnabled: true, // 生产环境是否启用mock
      // supportTs: false, // 是否支持TypeScript
    })
  ],
  resolve: {
    //根路径
    alias: {
      '@': path.resolve(__dirname, './src'), // 设置@别名
    },
    // 关键配置：强制项目只使用一个 React 实例
    dedupe: ['react', 'react-dom'],
  },
})
