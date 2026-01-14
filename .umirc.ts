import { defineConfig } from '@umijs/max';

export default defineConfig({
  // 配置为 qiankun 子应用
  qiankun: {
    slave: {},
  },

  routes: [
    {
      path: '/',
      component: '@/pages/index',
    },
  ],

  // 关闭 MFSU，避免模块加载问题
  mfsu: false,

  // 设置为子应用的 base
  base: '/',
  publicPath: '/',
});
