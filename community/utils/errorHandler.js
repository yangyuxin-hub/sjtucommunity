// 全局错误处理
export function setupErrorHandler() {
  // 捕获未处理的Promise错误
  uni.onUnhandledRejection((event) => {
    const { reason } = event
    
    // 忽略WebSocket相关错误（开发阶段没有后端服务）
    if (reason && reason.errMsg) {
      const errMsg = reason.errMsg
      
      // WebSocket错误列表
      const wsErrors = [
        'closeSocket:fail',
        'connectSocket:fail',
        'sendSocketMessage:fail',
        'WebSocket'
      ]
      
      // 如果是WebSocket错误，静默处理
      if (wsErrors.some(err => errMsg.includes(err))) {
        console.log('[开发提示] WebSocket未连接，等待后端服务启动')
        return true // 阻止错误继续传播
      }
    }
    
    // 其他错误正常处理
    console.error('未处理的Promise错误:', reason)
    return false
  })
  
  // 捕获全局错误
  uni.onError((error) => {
    console.error('全局错误:', error)
  })
}
