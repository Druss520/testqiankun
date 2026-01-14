/**
 * 动态设置 publicPath
 * 支持子应用在 qiankun 环境中正常运行
 */

if (window.__POWERED_BY_QIANKUN__) {
  // eslint-disable-next-line
  __webpack_publicPath__ = window.__INJECTED_PUBLIC_PATH_BY_QIANKUN__;
}
