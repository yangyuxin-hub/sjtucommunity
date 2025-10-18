<template>
	<view class="container">
		<!-- 顶部装饰区域 -->
		<view class="header-decoration">
			<view class="decoration-circle yellow"></view>
			<view class="decoration-circle green"></view>
		</view>

		<!-- 用户信息卡片 -->
		<view class="user-card">
			<view class="user-info">
				<image class="avatar" src="/static/logo.png" mode="aspectFill" />
				<text class="username">yangyuxin</text>
			</view>
		</view>

		<!-- 功能入口区域 -->
		<view class="function-section">
			<view class="function-grid">
				<view 
					v-for="item in functionList" 
					:key="item.id"
					class="function-item"
				>
					<view class="function-icon">{{ item.icon }}</view>
					<text class="function-name">{{ item.name }}</text>
				</view>
			</view>
		</view>

		<!-- 我的服务 -->
		<view class="service-section">
			<view class="section-header">
				<text class="section-title">我的服务</text>
			</view>
			<view class="service-list">
				<view 
					v-for="service in serviceList" 
					:key="service.id"
					class="service-item"
				>
					<view class="service-icon">{{ service.icon }}</view>
					<text class="service-name">{{ service.name }}</text>
				</view>
			</view>
		</view>
	</view>
</template>

<script setup>
import { ref } from 'vue'

const functionList = ref([
	{ id: 1, icon: '🎉', name: '活动信息' },
	{ id: 2, icon: '🛍️', name: '闲置商品' },
	{ id: 3, icon: '🔍', name: '失物招领' },
	{ id: 4, icon: '🚗', name: '结伴出行' },
	{ id: 5, icon: '📖', name: '新生指南' },
	{ id: 6, icon: '📮', name: '收件箱' },
	{ id: 7, icon: '🎁', name: '转赠市集' },
	{ id: 8, icon: '⚙️', name: '更多' }
])

const serviceList = ref([
	{ id: 1, icon: '🏠', name: '生活服务' },
	{ id: 2, icon: '💬', name: '愿源湖底' },
	{ id: 3, icon: '📺', name: '频道' },
	{ id: 4, icon: '👤', name: '个人' }
])
</script>

<style scoped>
.container {
	min-height: 100vh;
	background: #F5F5F5;
}

/* 顶部装饰 */
.header-decoration {
	position: relative;
	height: 300rpx;
	background: linear-gradient(135deg, #FFC107 0%, #FFD54F 100%);
	overflow: hidden;
}

.decoration-circle {
	position: absolute;
	border-radius: 50%;
}

.decoration-circle.yellow {
	width: 400rpx;
	height: 400rpx;
	background: rgba(255, 255, 255, 0.3);
	top: -100rpx;
	right: -50rpx;
}

.decoration-circle.green {
	width: 300rpx;
	height: 300rpx;
	background: #4CAF50;
	bottom: -100rpx;
	left: -50rpx;
}

/* 用户信息卡片 */
.user-card {
	margin: -100rpx 30rpx 30rpx;
	background: white;
	border-radius: 20rpx;
	padding: 40rpx;
	box-shadow: 0 4rpx 20rpx rgba(0, 0, 0, 0.08);
}

.user-info {
	display: flex;
	flex-direction: column;
	align-items: center;
	gap: 20rpx;
}

.avatar {
	width: 120rpx;
	height: 120rpx;
	border-radius: 50%;
	background: #E0E0E0;
	border: 4rpx solid white;
}

.username {
	font-size: 32rpx;
	font-weight: bold;
	color: #333;
}

/* 功能入口 */
.function-section {
	background: white;
	margin: 0 30rpx 30rpx;
	border-radius: 20rpx;
	padding: 40rpx 30rpx;
}

.function-grid {
	display: grid;
	grid-template-columns: repeat(4, 1fr);
	gap: 40rpx 20rpx;
}

.function-item {
	display: flex;
	flex-direction: column;
	align-items: center;
	gap: 16rpx;
}

.function-icon {
	width: 100rpx;
	height: 100rpx;
	background: linear-gradient(135deg, #FFF8E1 0%, #FFECB3 100%);
	border-radius: 20rpx;
	display: flex;
	align-items: center;
	justify-content: center;
	font-size: 48rpx;
}

.function-name {
	font-size: 24rpx;
	color: #666;
	text-align: center;
}

/* 我的服务 */
.service-section {
	background: white;
	margin: 0 30rpx;
	border-radius: 20rpx;
	padding: 30rpx;
}

.section-header {
	margin-bottom: 30rpx;
}

.section-title {
	font-size: 32rpx;
	font-weight: bold;
	color: #333;
}

.service-list {
	display: flex;
	justify-content: space-around;
}

.service-item {
	display: flex;
	flex-direction: column;
	align-items: center;
	gap: 16rpx;
}

.service-icon {
	width: 80rpx;
	height: 80rpx;
	background: #F5F5F5;
	border-radius: 50%;
	display: flex;
	align-items: center;
	justify-content: center;
	font-size: 40rpx;
}

.service-name {
	font-size: 24rpx;
	color: #666;
}
</style>
