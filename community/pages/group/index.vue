<template>
	<view class="container">
		<!-- 搜索栏 -->
		<view class="search-bar">
			<view class="search-input">
				<text class="search-icon">🔍</text>
				<text class="search-placeholder">搜索组局活动</text>
			</view>
			<view class="more-btn">
				<text>🔔</text>
			</view>
		</view>

		<!-- Tab栏 -->
		<view class="tabs">
			<view 
				v-for="(tab, index) in tabs" 
				:key="index"
				:class="['tab-item', { active: currentTab === index }]"
				@click="switchTab(index)"
			>
				<text>{{ tab }}</text>
				<view v-if="currentTab === index" class="tab-indicator"></view>
			</view>
		</view>

		<!-- 分类标签 -->
		<view class="category-section">
			<view class="section-header">
				<view class="section-title">
					<view class="title-bar"></view>
					<text class="title-text">热门活动</text>
				</view>
			</view>

			<!-- 组局列表 -->
			<scroll-view scroll-y class="group-list">
				<view 
					v-for="item in groupList" 
					:key="item.id"
					class="group-card"
				>
					<view class="group-header">
						<view class="creator-avatar" :style="{ background: generateUserColor(item.creator) }">
							<text class="avatar-emoji">{{ generateAvatar(item.creator) }}</text>
						</view>
						<view class="creator-info">
							<text class="creator-name">{{ item.creator }}</text>
							<text class="create-time">{{ item.time }}</text>
						</view>
						<view class="group-tag">{{ item.tag }}</view>
					</view>

					<view class="group-content">
						<text class="group-title">{{ item.title }}</text>
						<text class="group-desc">{{ item.description }}</text>
					</view>

					<view class="group-meta">
						<view class="meta-item">
							<text class="meta-icon">📅</text>
							<text class="meta-text">{{ item.date }}</text>
						</view>
						<view class="meta-item">
							<text class="meta-icon">📍</text>
							<text class="meta-text">{{ item.location }}</text>
						</view>
						<view class="meta-item">
							<text class="meta-icon">👥</text>
							<text class="meta-text">{{ item.current }}/{{ item.total }}人</text>
						</view>
					</view>

					<view class="group-footer">
						<view class="participants">
							<view 
								v-for="(participant, idx) in item.participants.slice(0, 5)" 
								:key="idx"
								class="participant-avatar" 
								:style="{ background: generateUserColor('participant' + idx) }"
							>
								<text class="participant-emoji">{{ generateAvatar('participant' + idx) }}</text>
							</view>
						</view>
						<view class="join-btn" :class="{ full: item.current >= item.total }">
							<text>{{ item.current >= item.total ? '已满' : '报名' }}</text>
						</view>
					</view>
				</view>
			</scroll-view>
		</view>

		<!-- 悬浮发布按钮 -->
		<view class="fab">
			<text class="fab-icon">+</text>
		</view>
	</view>
</template>

<script setup>
import { ref } from 'vue'
import { generateAvatar, generateUserColor } from '@/utils/avatarGenerator'

const tabs = ref(['推荐', '我发起的', '我参与的', '历史'])
const currentTab = ref(0)

const groupList = ref([
	{
		id: 1,
		creator: '张同学',
		avatar: '/static/logo.png',
		time: '2小时前',
		tag: '运动健身',
		title: '周末一起打篮球！',
		description: '本周六下午3点，东区篮球场，还差2个人，有兴趣的来！',
		date: '本周六 15:00',
		location: '东区篮球场',
		current: 3,
		total: 5,
		participants: ['/static/logo.png', '/static/logo.png', '/static/logo.png']
	},
	{
		id: 2,
		creator: '李同学',
		avatar: '/static/logo.png',
		time: '5小时前',
		tag: '学习交流',
		title: '图书馆组队自习',
		description: '准备期末考试，一起去图书馆学习，互相监督！',
		date: '明天 09:00',
		location: '主图书馆',
		current: 4,
		total: 6,
		participants: ['/static/logo.png', '/static/logo.png', '/static/logo.png', '/static/logo.png']
	},
	{
		id: 3,
		creator: '王同学',
		avatar: '/static/logo.png',
		time: '1天前',
		tag: '美食探店',
		title: '一起去吃火锅',
		description: '新开的火锅店，据说很好吃，组队去尝尝！',
		date: '周五 18:30',
		location: '五角场',
		current: 6,
		total: 8,
		participants: ['/static/logo.png', '/static/logo.png', '/static/logo.png', '/static/logo.png', '/static/logo.png', '/static/logo.png']
	},
	{
		id: 4,
		creator: '赵同学',
		avatar: '/static/logo.png',
		time: '1天前',
		tag: '电影观影',
		title: '周末看电影',
		description: '新上映的电影很不错，有人一起去看吗？',
		date: '周日 14:00',
		location: '万达影城',
		current: 2,
		total: 4,
		participants: ['/static/logo.png', '/static/logo.png']
	}
])

const switchTab = (index) => {
	currentTab.value = index
}
</script>

<style scoped>
.container {
	min-height: 100vh;
	background: #F5F5F5;
}

/* 搜索栏 */
.search-bar {
	display: flex;
	align-items: center;
	padding: 20rpx 30rpx;
	background: white;
	gap: 20rpx;
}

.search-input {
	flex: 1;
	display: flex;
	align-items: center;
	padding: 16rpx 24rpx;
	background: #F5F5F5;
	border-radius: 40rpx;
	gap: 16rpx;
}

.search-icon {
	font-size: 32rpx;
}

.search-placeholder {
	font-size: 28rpx;
	color: #999;
}

.more-btn {
	width: 64rpx;
	height: 64rpx;
	display: flex;
	align-items: center;
	justify-content: center;
	font-size: 40rpx;
	color: #333;
}

/* Tab栏 */
.tabs {
	display: flex;
	background: white;
	padding: 0 30rpx;
	gap: 40rpx;
}

.tab-item {
	position: relative;
	padding: 24rpx 0;
	font-size: 32rpx;
	color: #666;
}

.tab-item.active {
	color: #333;
	font-weight: bold;
}

.tab-indicator {
	position: absolute;
	bottom: 0;
	left: 50%;
	transform: translateX(-50%);
	width: 40rpx;
	height: 6rpx;
	background: #4CAF50;
	border-radius: 3rpx;
}

/* 分类区域 */
.category-section {
	margin-top: 20rpx;
	background: white;
	padding: 30rpx;
}

.section-header {
	display: flex;
	justify-content: space-between;
	align-items: center;
	margin-bottom: 30rpx;
}

.section-title {
	display: flex;
	align-items: center;
	gap: 16rpx;
}

.title-bar {
	width: 6rpx;
	height: 32rpx;
	background: #4CAF50;
	border-radius: 3rpx;
}

.title-text {
	font-size: 36rpx;
	font-weight: bold;
	color: #333;
}

/* 组局列表 */
.group-list {
	height: calc(100vh - 400rpx);
}

.group-card {
	background: white;
	border-radius: 20rpx;
	padding: 30rpx;
	margin-bottom: 24rpx;
	box-shadow: 0 2rpx 12rpx rgba(0, 0, 0, 0.04);
}

/* 组局头部 */
.group-header {
	display: flex;
	align-items: center;
	margin-bottom: 24rpx;
}

.creator-avatar {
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

.creator-info {
	flex: 1;
	display: flex;
	flex-direction: column;
	gap: 8rpx;
}

.creator-name {
	font-size: 28rpx;
	font-weight: bold;
	color: #333;
}

.create-time {
	font-size: 24rpx;
	color: #999;
}

.group-tag {
	padding: 8rpx 20rpx;
	background: linear-gradient(135deg, #E8F5E9 0%, #C8E6C9 100%);
	color: #4CAF50;
	font-size: 24rpx;
	border-radius: 24rpx;
	font-weight: 500;
}

/* 组局内容 */
.group-content {
	margin-bottom: 24rpx;
}

.group-title {
	font-size: 34rpx;
	font-weight: bold;
	color: #1a1a1a;
	display: block;
	margin-bottom: 16rpx;
	line-height: 1.5;
}

.group-desc {
	font-size: 28rpx;
	color: #666;
	line-height: 1.6;
	display: block;
}

/* 组局信息 */
.group-meta {
	display: flex;
	flex-wrap: wrap;
	gap: 24rpx;
	margin-bottom: 24rpx;
	padding: 20rpx;
	background: #F8F8F8;
	border-radius: 12rpx;
}

.meta-item {
	display: flex;
	align-items: center;
	gap: 8rpx;
}

.meta-icon {
	font-size: 28rpx;
}

.meta-text {
	font-size: 26rpx;
	color: #666;
}

/* 组局底部 */
.group-footer {
	display: flex;
	justify-content: space-between;
	align-items: center;
	padding-top: 24rpx;
	border-top: 1px solid #F0F0F0;
}

.participants {
	display: flex;
	gap: -16rpx;
}

.participant-avatar {
	width: 56rpx;
	height: 56rpx;
	border-radius: 50%;
	border: 3rpx solid white;
	margin-left: -16rpx;
	display: flex;
	align-items: center;
	justify-content: center;
}

.participant-avatar:first-child {
	margin-left: 0;
}

.participant-emoji {
	font-size: 32rpx;
}

.join-btn {
	padding: 16rpx 48rpx;
	background: linear-gradient(135deg, #4CAF50 0%, #66BB6A 100%);
	color: white;
	border-radius: 40rpx;
	font-size: 28rpx;
	font-weight: bold;
	box-shadow: 0 4rpx 12rpx rgba(76, 175, 80, 0.3);
}

.join-btn.full {
	background: #E0E0E0;
	color: #999;
	box-shadow: none;
}

/* 悬浮按钮 */
.fab {
	position: fixed;
	right: 40rpx;
	bottom: 140rpx;
	width: 112rpx;
	height: 112rpx;
	background: linear-gradient(135deg, #4CAF50 0%, #66BB6A 100%);
	border-radius: 50%;
	display: flex;
	align-items: center;
	justify-content: center;
	box-shadow: 0 8rpx 32rpx rgba(76, 175, 80, 0.5);
	z-index: 999;
}

.fab:active {
	transform: scale(0.9);
}

.fab-icon {
	font-size: 60rpx;
	color: white;
	font-weight: 300;
}
</style>
