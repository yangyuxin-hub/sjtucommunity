<template>
	<view class="container">
		<!-- 圈子头部 -->
		<view class="circle-header">
			<view class="circle-cover">
				<text class="cover-emoji">{{ circleInfo.emoji }}</text>
			</view>
			<view class="circle-info">
				<text class="circle-name">{{ circleInfo.name }}</text>
				<text class="circle-desc">{{ circleInfo.memberCount }}万+名收藏家在分享他们的聊...</text>
				<text class="circle-sub-desc">{{ circleInfo.description }}</text>
			</view>
			<view class="join-btn">
				<text>+ 加入</text>
			</view>
		</view>

		<!-- Tab切换 -->
		<view class="tabs">
			<view 
				v-for="(tab, index) in tabs" 
				:key="index"
				:class="['tab-item', { active: currentTab === index }]"
				@click="switchTab(index)"
			>
				<text>{{ tab }}</text>
			</view>
		</view>

		<!-- 动态列表 -->
		<scroll-view scroll-y class="post-list">
			<view 
				v-for="post in posts" 
				:key="post.id"
				class="post-card"
			>
				<!-- 用户信息 -->
				<view class="post-header">
					<view class="avatar" :style="{ background: post.avatarColor }">
						<text class="avatar-emoji">{{ post.avatar }}</text>
					</view>
					<view class="user-info">
						<text class="username">{{ post.username }}</text>
						<text class="post-info">{{ post.time }} · {{ post.source }}</text>
					</view>
				</view>

				<!-- 帖子内容 -->
				<view class="post-content">
					<text class="content-text">{{ post.content }}</text>
					<image 
						v-if="post.image" 
						class="content-image" 
						:src="post.image" 
						mode="aspectFill"
					/>
				</view>

				<!-- 操作栏 -->
				<view class="post-actions">
					<view class="action-item">
						<text class="action-icon">👍</text>
						<text class="action-count">{{ post.likes }}</text>
					</view>
					<view class="action-item">
						<text class="action-icon">💬</text>
						<text class="action-count">{{ post.comments }}</text>
					</view>
					<view class="action-item">
						<text class="action-icon">↗️</text>
						<text class="action-count">{{ post.shares }}</text>
					</view>
					<view class="action-more">
						<text>⋯</text>
					</view>
				</view>
			</view>
		</scroll-view>

		<!-- 悬浮发布按钮 -->
		<view class="fab">
			<text class="fab-icon">✏️</text>
		</view>
	</view>
</template>

<script setup>
import { ref, onMounted } from 'vue'

const circleInfo = ref({})
const tabs = ref(['动态', '热门'])
const currentTab = ref(0)
const posts = ref([])

// 获取URL参数
const getUrlParams = () => {
	const pages = getCurrentPages()
	const currentPage = pages[pages.length - 1]
	return currentPage.options || {}
}

onMounted(() => {
	// 获取圈子ID
	const options = getUrlParams()
	const circleId = options.id || 'tech'
	console.log('圈子详情页加载，ID:', circleId)
	loadCircleInfo(circleId)
	loadPosts(circleId)
})

const loadCircleInfo = (circleId) => {
	// 模拟圈子数据
	const circles = {
		tech: {
			name: '奇葩聊天截图博物馆',
			emoji: '💬',
			memberCount: 100,
			description: '分享你和朋友的奇葩聊天截图'
		},
		food: {
			name: '校园美食探店',
			emoji: '🍔',
			memberCount: 50,
			description: '发现校园周边的美食'
		},
		study: {
			name: '学习打卡',
			emoji: '📚',
			memberCount: 80,
			description: '一起学习，互相监督'
		},
		sports: {
			name: '运动健身',
			emoji: '🏃',
			memberCount: 60,
			description: '分享运动日常'
		}
	}
	
	circleInfo.value = circles[circleId] || circles.tech
}

const loadPosts = (circleId) => {
	posts.value = [
		{
			id: 1,
			username: '卖菜养娃的狗老板',
			avatar: '👨‍💼',
			avatarColor: '#FF6B6B',
			time: '2小时前',
			source: '自定义来源',
			content: '今天又是充实的一天，完成了三个项目的需求分析...',
			image: '/static/logo.png',
			likes: 5,
			comments: 5,
			shares: 0
		},
		{
			id: 2,
			username: '神秘朋友-杂工版',
			avatar: '🐱',
			avatarColor: '#4ECDC4',
			time: '5小时前',
			source: '热门的最不受欢迎的推荐',
			content: '你可以是一条准钓的鱼，但不能是一头倔强的驴。',
			image: '/static/logo.png',
			likes: 2,
			comments: 0,
			shares: 0
		},
		{
			id: 3,
			username: '安吉丽娜米线',
			avatar: '👩',
			avatarColor: '#45B7D1',
			time: '1天前',
			source: 'ISFD 一个没啥好关注的',
			content: '(๑•̀ㅂ•́)و✧',
			image: '',
			likes: 0,
			comments: 0,
			shares: 0
		}
	]
}

const switchTab = (index) => {
	currentTab.value = index
}
</script>

<style scoped>
.container {
	min-height: 100vh;
	background: #F5F5F5;
}

/* 圈子头部 */
.circle-header {
	background: linear-gradient(135deg, #8BC34A 0%, #689F38 100%);
	padding: 40rpx 30rpx;
	display: flex;
	align-items: flex-start;
	gap: 24rpx;
}

.circle-cover {
	width: 120rpx;
	height: 120rpx;
	background: white;
	border-radius: 20rpx;
	display: flex;
	align-items: center;
	justify-content: center;
}

.cover-emoji {
	font-size: 64rpx;
}

.circle-info {
	flex: 1;
	display: flex;
	flex-direction: column;
	gap: 8rpx;
}

.circle-name {
	font-size: 36rpx;
	font-weight: bold;
	color: white;
}

.circle-desc {
	font-size: 24rpx;
	color: rgba(255, 255, 255, 0.9);
}

.circle-sub-desc {
	font-size: 22rpx;
	color: rgba(255, 255, 255, 0.7);
}

.join-btn {
	padding: 12rpx 32rpx;
	background: #FFC107;
	border-radius: 40rpx;
	color: #333;
	font-size: 28rpx;
	font-weight: bold;
}

/* Tab切换 */
.tabs {
	display: flex;
	background: white;
	padding: 0 30rpx;
	gap: 60rpx;
}

.tab-item {
	padding: 24rpx 0;
	font-size: 32rpx;
	color: #666;
	position: relative;
}

.tab-item.active {
	color: #333;
	font-weight: bold;
}

.tab-item.active::after {
	content: '';
	position: absolute;
	bottom: 0;
	left: 50%;
	transform: translateX(-50%);
	width: 40rpx;
	height: 6rpx;
	background: #8BC34A;
	border-radius: 3rpx;
}

/* 帖子列表 */
.post-list {
	height: calc(100vh - 400rpx);
}

.post-card {
	background: white;
	padding: 30rpx;
	margin-bottom: 20rpx;
}

.post-header {
	display: flex;
	align-items: center;
	margin-bottom: 20rpx;
}

.avatar {
	width: 80rpx;
	height: 80rpx;
	border-radius: 50%;
	margin-right: 20rpx;
	display: flex;
	align-items: center;
	justify-content: center;
}

.avatar-emoji {
	font-size: 48rpx;
}

.user-info {
	flex: 1;
	display: flex;
	flex-direction: column;
	gap: 8rpx;
}

.username {
	font-size: 30rpx;
	font-weight: bold;
	color: #333;
}

.post-info {
	font-size: 24rpx;
	color: #999;
}

.post-content {
	margin-bottom: 20rpx;
}

.content-text {
	font-size: 28rpx;
	color: #333;
	line-height: 1.6;
	display: block;
	margin-bottom: 20rpx;
}

.content-image {
	width: 100%;
	height: 400rpx;
	border-radius: 12rpx;
	background: #F5F5F5;
}

.post-actions {
	display: flex;
	align-items: center;
	gap: 40rpx;
	padding-top: 20rpx;
	border-top: 1px solid #F0F0F0;
}

.action-item {
	display: flex;
	align-items: center;
	gap: 8rpx;
}

.action-icon {
	font-size: 32rpx;
}

.action-count {
	font-size: 26rpx;
	color: #666;
}

.action-more {
	margin-left: auto;
	font-size: 32rpx;
	color: #999;
}

/* 悬浮按钮 */
.fab {
	position: fixed;
	right: 40rpx;
	bottom: 140rpx;
	width: 112rpx;
	height: 112rpx;
	background: linear-gradient(135deg, #FFC107 0%, #FFD54F 100%);
	border-radius: 50%;
	display: flex;
	align-items: center;
	justify-content: center;
	box-shadow: 0 8rpx 32rpx rgba(255, 193, 7, 0.5);
	z-index: 999;
}

.fab:active {
	transform: scale(0.9);
}

.fab-icon {
	font-size: 52rpx;
}
</style>
