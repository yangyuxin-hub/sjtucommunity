module.exports = {
  // 关闭生产环境的source map
  productionSourceMap: false,
  
  // 配置webpack
  configureWebpack: {
    // 关闭性能提示
    performance: {
      hints: false
    },
    // 优化配置
    optimization: {
      minimize: false
    }
  },
  
  // 开发服务器配置
  devServer: {
    // 关闭overlay错误提示
    client: {
      overlay: {
        errors: false,
        warnings: false
      }
    },
    // 关闭热更新
    hot: false,
    liveReload: false
  },
  
  // 关闭eslint
  lintOnSave: false
}
