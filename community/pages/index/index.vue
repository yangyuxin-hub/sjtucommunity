<template>
	<view class="container">
		<!-- 自定义导航栏 -->
		<view class="custom-navbar" :style="{ paddingTop: statusBarHeight + 'px' }">
			<view class="navbar-content">
				<text class="navbar-title">校园社区</text>
				<view class="navbar-icons">
					<view class="icon-btn">
						<text class="icon">🔍</text>
					</view>
					<view class="icon-btn">
						<text class="icon badge">💬</text>
						<view class="badge-dot"></view>
					</view>
					<view class="icon-btn" @click="goToPublish">
						<text class="icon">✏️</text>
					</view>
				</view>
			</view>
		</view>

		<!-- Tab切换 -->
		<view class="tabs">
			<view 
				v-for="(tab, index) in tabs" 
				:key="index"
				:class="['tab', { active: currentTab === index }]"
				@click="switchTab(index)"
			>
				{{ tab }}
			</view>
		</view>

		<!-- 帖子列表 -->
		<scroll-view 
			scroll-y 
			class="post-list"
			@scrolltolower="loadMore"
		>
			<view 
				v-for="post in posts" 
				:key="post.id"
				class="post-card"
			>
				<!-- 帖子头部 -->
				<view class="post-header">
					<view class="avatar" :style="{ background: generateUserColor(post.username) }">
						<text class="avatar-emoji">{{ generateAvatar(post.username) }}</text>
					</view>
					<view class="user-info">
						<text class="username">{{ post.username }}</text>
						<text class="time">{{ post.time }}</text>
					</view>
					<view 
						class="community-tag" 
						@click.stop="goToCircle(post.circle.id)"
						:data-circle-id="post.circle.id"
					>
						{{ post.community }}
					</view>
				</view>

				<!-- 帖子内容 -->
				<view class="post-content">
					<text class="title">{{ post.title }}</text>
					<text class="desc">{{ post.content }}</text>
					<!-- 图片网格 -->
					<view v-if="post.images && post.images.length > 0" class="images-grid">
						<view 
							v-for="(img, idx) in post.images" 
							:key="idx"
							class="grid-item"
							:style="{ background: img.color }"
						>
							<text class="grid-emoji">{{ img.content }}</text>
						</view>
					</view>
				</view>

				<!-- 帖子底部 -->
				<view class="post-footer">
					<view class="action-item" @click="toggleLike(post)">
						<text :class="['action-icon', { liked: post.isLiked }]">
							{{ post.isLiked ? '❤️' : '👍' }}
						</text>
						<text class="count">{{ post.likes }}</text>
					</view>
					<view class="action-item" @click="addComment(post)">
						<text class="action-icon">💬</text>
						<text class="count">{{ post.comments }}</text>
					</view>
					<view class="action-item" @click="toggleCollect(post)">
						<text :class="['action-icon', { collected: post.isCollected }]">
							{{ post.isCollected ? '⭐' : '☆' }}
						</text>
					</view>
					<view class="action-item" @click="sharePost(post)">
						<text class="action-icon">↗️</text>
					</view>
				</view>
			</view>

			<!-- 加载更多 -->
			<view class="load-more">
				<text>{{ loadingText }}</text>
			</view>
		</scroll-view>

		<!-- 悬浮发帖按钮 -->
		<view class="fab" @click="goToPublish">
			<text class="fab-icon">✏️</text>
		</view>
	</view>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { generateAvatar, generateUserColor } from '@/utils/avatarGenerator'

// 状态栏高度
const statusBarHeight = ref(0)

// Tab数据
const tabs = ref(['热门', '最新', '关注'])
const currentTab = ref(0)

// 帖子数据
const posts = ref([
	{
		id: 1,
		username: '张同学',
		avatar: '/static/logo.png',
		time: '2小时前',
		community: '校园动态',
		circle: { id: 'tech', name: '#奇葩聊天截图博物馆' },
		title: '今天天气真不错',
		content: '阳光明媚，适合出去走走',
		images: [],
		likes: 42,
		comments: 12,
		isLiked: false,
		isCollected: false
	},
	{
		id: 2,
		username: '李同学',
		avatar: '/static/logo.png',
		time: '5小时前',
		community: '学习交流',
		circle: { id: 'study', name: '#学习打卡' },
		title: '分享一个学习方法',
		content: '最近发现了一个很好用的记忆技巧...',
		images: [
			{ type: 'emoji', content: '📚', color: '#E3F2FD' },
			{ type: 'emoji', content: '✏️', color: '#F3E5F5' },
			{ type: 'emoji', content: '💡', color: '#FFF9C4' }
		],
		likes: 128,
		comments: 34,
		isLiked: false,
		isCollected: false
	},
	{
		id: 3,
		username: '王同学',
		avatar: '/static/logo.png',
		time: '1天前',
		community: '美食推荐',
		circle: { id: 'food', name: '#校园美食探店' },
		title: '食堂新出的菜品',
		content: '今天尝试了新菜，味道还不错',
		images: [],
		likes: 89,
		comments: 23,
		isLiked: false,
		isCollected: false
	},
	{
		id: 4,
		username: '赵同学',
		avatar: '/static/logo.png',
		time: '2天前',
		community: '运动健身',
		circle: { id: 'sports', name: '#运动健身' },
		title: '今天跑步打卡',
		content: '坚持运动第30天！💪',
		images: [],
		likes: 56,
		comments: 8,
		isLiked: false,
		isCollected: false
	}
])

const loadingText = ref('上拉加载更多')

// 切换Tab
const switchTab = (index) => {
	currentTab.value = index
	console.log('切换到Tab:', tabs.value[index])
}

// 加载更多
const loadMore = () => {
	loadingText.value = '加载中...'
	setTimeout(() => {
		loadingText.value = '上拉加载更多'
	}, 1000)
}

// 跳转到圈子详情
const goToCircle = (circleId) => {
	console.log('点击圈子标签，ID:', circleId)
	if (!circleId) {
		console.error('圈子ID为空')
		return
	}
	uni.navigateTo({
		url: `/pages/circle/detail?id=${circleId}`,
		fail: (err) => {
			console.error('跳转失败:', err)
		},
		success: () => {
			console.log('跳转成功')
		}
	})
}

// 跳转到发布页面
const goToPublish = () => {
	uni.navigateTo({
		url: '/pages/publish/post'
	})
}

// 点赞/取消点赞
const toggleLike = (post) => {
	if (post.isLiked) {
		// 取消点赞
		post.likes--
		post.isLiked = false
		uni.showToast({
			title: '已取消点赞',
			icon: 'none',
			duration: 1000
		})
	} else {
		// 点赞
		post.likes++
		post.isLiked = true
		uni.showToast({
			title: '点赞成功',
			icon: 'success',
			duration: 1000
		})
	}
}

// 添加评论
const addComment = (post) => {
	uni.showModal({
		title: '添加评论',
		editable: true,
		placeholderText: '说点什么...',
		success: (res) => {
			if (res.confirm && res.content) {
				post.comments++
				uni.showToast({
					title: '评论成功',
					icon: 'success',
					duration: 1000
				})
				console.log('评论内容:', res.content)
			}
		}
	})
}

// 收藏/取消收藏
const toggleCollect = (post) => {
	if (post.isCollected) {
		// 取消收藏
		post.isCollected = false
		uni.showToast({
			title: '已取消收藏',
			icon: 'none',
			duration: 1000
		})
	} else {
		// 收藏
		post.isCollected = true
		uni.showToast({
			title: '收藏成功',
			icon: 'success',
			duration: 1000
		})
	}
}

// 分享帖子
const sharePost = (post) => {
	uni.showActionSheet({
		itemList: ['分享到微信', '分享到朋友圈', '复制链接'],
		success: (res) => {
			const actions = ['分享到微信', '分享到朋友圈', '复制链接']
			uni.showToast({
				title: actions[res.tapIndex],
				icon: 'success',
				duration: 1000
			})
		}
	})
}

onMounted(() => {
	// 获取状态栏高度
	const systemInfo = uni.getSystemInfoSync()
	statusBarHeight.value = systemInfo.statusBarHeight || 0
	
	// 监听新帖子事件
	uni.$on('newPost', (newPost) => {
		console.log('收到新帖子:', newPost)
		// 将新帖子添加到列表顶部
		posts.value.unshift(newPost)
	})
})

// 页面卸载时移除监听
onUnmounted(() => {
	uni.$off('newPost')
})
</script>

<style scoped>
.container {
	min-height: 100vh;
	background: #F5F5F5;
}

/* 自定义导航栏 */
.custom-navbar {
	background: #FFFFFF;
	box-shadow: 0 2rpx 8rpx rgba(0, 0, 0, 0.05);
}

.navbar-content {
	height: 88rpx;
	display: flex;
	align-items: center;
	justify-content: space-between;
	padding: 0 30rpx;
}

.navbar-title {
	font-size: 38rpx;
	font-weight: bold;
	color: #333;
	letter-spacing: 1rpx;
}

.navbar-icons {
	display: flex;
	gap: 20rpx;
}

.icon-btn {
	width: 64rpx;
	height: 64rpx;
	display: flex;
	align-items: center;
	justify-content: center;
	border-radius: 50%;
	background: #F8F8F8;
	transition: all 0.3s;
	position: relative;
}

.icon-btn:active {
	background: #EFEFEF;
	transform: scale(0.95);
}

.icon {
	font-size: 36rpx;
}

.badge-dot {
	position: absolute;
	top: 8rpx;
	right: 8rpx;
	width: 16rpx;
	height: 16rpx;
	background: #FF4444;
	border-radius: 50%;
	border: 2rpx solid white;
}

/* Tab切换 */
.tabs {
	display: flex;
	background: #FFFFFF;
	padding: 24rpx 30rpx;
	gap: 60rpx;
}

.tab {
	padding: 12rpx 24rpx;
	font-size: 32rpx;
	color: #666;
	position: relative;
	transition: all 0.3s;
}

.tab.active {
	color: #FF6B6B;
	font-weight: bold;
	font-size: 34rpx;
}

.tab.active::after {
	content: '';
	position: absolute;
	bottom: -24rpx;
	left: 50%;
	transform: translateX(-50%);
	width: 48rpx;
	height: 6rpx;
	background: linear-gradient(90deg, #FF6B6B 0%, #FF8E8E 100%);
	border-radius: 3rpx;
}

/* 帖子列表 */
.post-list {

	.post-card {
		background: white;
		padding: 30rpx;
		margin: 0 20rpx 20rpx;
		border-radius: 16rpx;
		box-shadow: 0 2rpx 12rpx rgba(0, 0, 0, 0.04);
		transition: all 0.3s;
	}

	.post-card:active {
		transform: scale(0.98);
		box-shadow: 0 2rpx 8rpx rgba(0, 0, 0, 0.06);
	}
}

/* 帖子头部 */
.post-header {
	display: flex;
	align-items: center;
	margin-bottom: 24rpx;
}

.avatar {
	width: 80rpx;
	height: 80rpx;
	border-radius: 50%;
	margin-right: 20rpx;
	display: flex;
	align-items: center;
	justify-content: center;
	overflow: hidden;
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
	font-size: 28rpx;
	font-weight: bold;
	color: #333;
}

.time {
	font-size: 24rpx;
	color: #999;
}

.community-tag {
	padding: 8rpx 20rpx;
	background: linear-gradient(135deg, #FFE5E5 0%, #FFD0D0 100%);
	color: #FF6B6B;
	font-size: 24rpx;
	border-radius: 24rpx;
	font-weight: 500;
	cursor: pointer;
	transition: all 0.3s;
}

.community-tag:active {
	opacity: 0.7;
	transform: scale(0.95);
}

/* 帖子内容 */
.post-content {
	margin-bottom: 24rpx;
}

.title {
	font-size: 34rpx;
	font-weight: bold;
	color: #1a1a1a;
	display: block;
	margin-bottom: 16rpx;
	line-height: 1.6;
	letter-spacing: 0.5rpx;
}

.desc {
	font-size: 28rpx;
	color: #666;
	line-height: 1.8;
	display: block;
	margin-bottom: 16rpx;
	display: -webkit-box;
	-webkit-box-orient: vertical;
	-webkit-line-clamp: 2;
	overflow: hidden;
	text-overflow: ellipsis;
}

.post-image {
	width: 100%;
	height: 300rpx;
	border-radius: 12rpx;
	background: #E5E5E5;
}

/* 图片网格 */
.images-grid {
	display: grid;
	grid-template-columns: repeat(3, 1fr);
	gap: 8rpx;
	margin-top: 20rpx;
}

.grid-item {
	aspect-ratio: 1;
	border-radius: 12rpx;
	display: flex;
	align-items: center;
	justify-content: center;
	overflow: hidden;
}

.grid-emoji {
	font-size: 80rpx;
}

/* 帖子底部 */
.post-footer {
	display: flex;
	gap: 48rpx;
	padding-top: 24rpx;
	border-top: 1px solid #F5F5F5;
}

.action-item {
	display: flex;
	align-items: center;
	gap: 12rpx;
	color: #999;
	font-size: 26rpx;
	padding: 8rpx 16rpx;
	border-radius: 32rpx;
	transition: all 0.3s;
}

.action-item:active {
	background: #F8F8F8;
}

.action-item .count {
	font-weight: 500;
}

.action-icon {
	font-size: 32rpx;
	transition: all 0.3s;
}

.action-icon.liked {
	animation: heartBeat 0.3s ease-in-out;
}

.action-icon.collected {
	color: #FFC107;
}

@keyframes heartBeat {
	0%, 100% {
		transform: scale(1);
	}
	50% {
		transform: scale(1.3);
	}
}

/* 加载更多 */
.load-more {
	padding: 30rpx;
	text-align: center;
	color: #999;
	font-size: 26rpx;
}

/* 悬浮按钮 */
.fab {
	position: fixed;
	right: 40rpx;
	bottom: 140rpx;
	width: 112rpx;
	height: 112rpx;
	background: linear-gradient(135deg, #FF6B6B 0%, #FF8E8E 100%);
	border-radius: 50%;
	display: flex;
	align-items: center;
	justify-content: center;
	box-shadow: 0 8rpx 32rpx rgba(255, 107, 107, 0.5);
	transition: all 0.3s;
	z-index: 999;
}

.fab:active {
	transform: scale(0.9);
	box-shadow: 0 4rpx 16rpx rgba(255, 107, 107, 0.6);
}

.fab-icon {
	font-size: 52rpx;
}
</style>
