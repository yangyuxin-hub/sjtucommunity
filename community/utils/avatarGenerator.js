// 头像生成器 - 为每个用户生成不同的头像
export function generateAvatar(userId) {
  const avatars = [
    '👨', '👩', '👦', '👧', '🧑', '👴', '👵', 
    '👨‍🎓', '👩‍🎓', '👨‍💼', '👩‍💼', '👨‍🔬', '👩‍🔬',
    '👨‍🎨', '👩‍🎨', '👨‍🍳', '👩‍🍳', '👨‍🏫', '👩‍🏫',
    '🐶', '🐱', '🐭', '🐹', '🐰', '🦊', '🐻', '🐼',
    '🐨', '🐯', '🦁', '🐮', '🐷', '🐸', '🐵', '🐔'
  ]
  
  // 根据userId生成一个稳定的索引
  const index = Math.abs(hashCode(userId)) % avatars.length
  return avatars[index]
}

// 简单的哈希函数
function hashCode(str) {
  let hash = 0
  for (let i = 0; i < str.length; i++) {
    const char = str.charCodeAt(i)
    hash = ((hash << 5) - hash) + char
    hash = hash & hash
  }
  return hash
}

// 物品图片生成器 - 根据物品名称生成对应图片
export function generateGoodsImage(title) {
  const keywords = {
    // 餐饮类
    '餐券': '🍽️',
    '食堂': '🍱',
    '外卖': '🍔',
    '咖啡': '☕',
    '奶茶': '🧋',
    '火锅': '🍲',
    
    // 家具类
    '椅子': '🪑',
    '桌子': '🪑',
    '沙发': '🛋️',
    '床': '🛏️',
    '柜子': '🗄️',
    
    // 电子产品
    '手机': '📱',
    '电脑': '💻',
    '平板': '📱',
    '耳机': '🎧',
    '键盘': '⌨️',
    '鼠标': '🖱️',
    '充电': '🔌',
    '电池': '🔋',
    
    // 学习用品
    '书': '📚',
    '笔': '✏️',
    '本子': '📓',
    '台灯': '💡',
    '计算器': '🧮',
    
    // 生活用品
    '杯子': '☕',
    '水壶': '🫖',
    '伞': '☂️',
    '包': '🎒',
    '衣服': '👕',
    '鞋': '👟',
    '帽子': '🧢',
    '眼镜': '👓',
    
    // 运动器材
    '篮球': '🏀',
    '足球': '⚽',
    '羽毛球': '🏸',
    '网球': '🎾',
    '乒乓球': '🏓',
    '自行车': '🚲',
    '滑板': '🛹',
    
    // 乐器
    '吉他': '🎸',
    '钢琴': '🎹',
    '小提琴': '🎻',
    
    // 其他
    '打火机': '🔥',
    '钥匙': '🔑',
    '手表': '⌚',
    '相机': '📷',
    '玩具': '🧸',
    '植物': '🌱',
    '花': '🌸'
  }
  
  // 查找匹配的关键词
  for (const [keyword, emoji] of Object.entries(keywords)) {
    if (title.includes(keyword)) {
      return emoji
    }
  }
  
  // 默认图片
  return '📦'
}

// 为用户名生成颜色
export function generateUserColor(userId) {
  const colors = [
    '#FF6B6B', '#4ECDC4', '#45B7D1', '#FFA07A', '#98D8C8',
    '#F7DC6F', '#BB8FCE', '#85C1E2', '#F8B88B', '#FAD7A0'
  ]
  
  const index = Math.abs(hashCode(userId)) % colors.length
  return colors[index]
}
