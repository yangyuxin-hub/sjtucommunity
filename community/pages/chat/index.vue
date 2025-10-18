<template>
	<view class="container">
		<!-- 订阅通知区域 -->
		<view class="subscribe-section">
			<view class="section-header">
				<view class="section-title">
					<view class="title-bar"></view>
					<text class="title-text">订阅通知</text>
				</view>
			</view>

			<view class="subscribe-list">
				<view 
					v-for="item in subscribeList" 
					:key="item.id"
					class="subscribe-item"
				>
					<view class="subscribe-info">
						<text class="subscribe-name">{{ item.name }}</text>
						<text class="subscribe-url">{{ item.url }}</text>
					</view>
					<switch :checked="item.enabled" color="#4CAF50" />
				</view>
			</view>
		</view>

		<!-- 通知列表 -->
		<view class="notification-section">
			<view 
				v-for="group in notificationGroups" 
				:key="group.id"
				class="notification-group"
			>
				<view class="group-header">
					<view class="group-title">
						<view class="title-bar"></view>
						<text class="title-text">{{ group.name }}</text>
					</view>
					<text class="arrow">›</text>
				</view>

				<view class="notification-list">
					<view 
						v-for="notification in group.notifications" 
						:key="notification.id"
						class="notification-item"
					>
						<text class="notification-title">{{ notification.title }}</text>
						<text class="notification-date">{{ notification.date }}</text>
					</view>
				</view>
			</view>
		</view>
	</view>
</template>

<script setup>
import { ref } from 'vue'

const subscribeList = ref([
	{
		id: 1,
		name: '教学信息网',
		url: 'jwc.sjtu.edu.cn',
		enabled: true
	},
	{
		id: 2,
		name: '研究生院',
		url: 'gs.sjtu.edu.cn',
		enabled: false
	}
])

const notificationGroups = ref([
	{
		id: 1,
		name: '教学信息网',
		notifications: [
			{
				id: 1,
				title: '关于我校2026届本科预毕业生图像采集的通知',
				date: '2025-10-15'
			},
			{
				id: 2,
				title: '关于2025级平台能力测试考试的通知',
				date: '2025-10-13'
			},
			{
				id: 3,
				title: '上海交通大学2025-2026-1学期本科课程"过程评价"的通知',
				date: '2025-10-11'
			},
			{
				id: 4,
				title: '关于通识核心课、公共选修课、新生研讨课开课申报的通知（2025-2026-2）',
				date: '2025-10-11'
			}
		]
	},
	{
		id: 2,
		name: '研究生院',
		notifications: [
			{
				id: 5,
				title: '上海交通大学关于2026届全日制本科生毕业设计（论文）工作的通知',
				date: '2025-10-10'
			},
			{
				id: 6,
				title: '上海交通大学2025级微积分类课程选拔考试录取结果',
				date: '2025-09-30'
			}
		]
	}
])
</script>

<style scoped>
.container {
	min-height: 100vh;
	background: #F5F5F5;
}

/* 订阅通知区域 */
.subscribe-section {
	background: white;
	padding: 30rpx;
	margin-bottom: 20rpx;
}

.section-header {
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
	background: #FFC107;
	border-radius: 3rpx;
}

.title-text {
	font-size: 36rpx;
	font-weight: bold;
	color: #333;
}

.subscribe-list {
	display: flex;
	flex-direction: column;
	gap: 24rpx;
}

.subscribe-item {
	display: flex;
	justify-content: space-between;
	align-items: center;
	padding: 24rpx 0;
}

.subscribe-info {
	display: flex;
	flex-direction: column;
	gap: 8rpx;
}

.subscribe-name {
	font-size: 30rpx;
	color: #333;
	font-weight: 500;
}

.subscribe-url {
	font-size: 24rpx;
	color: #999;
}

/* 通知列表 */
.notification-section {
	display: flex;
	flex-direction: column;
	gap: 20rpx;
}

.notification-group {
	background: white;
	padding: 30rpx;
}

.group-header {
	display: flex;
	justify-content: space-between;
	align-items: center;
	margin-bottom: 24rpx;
}

.group-title {
	display: flex;
	align-items: center;
	gap: 16rpx;
}

.arrow {
	font-size: 36rpx;
	color: #999;
}

.notification-list {
	display: flex;
	flex-direction: column;
}

.notification-item {
	display: flex;
	flex-direction: column;
	gap: 12rpx;
	padding: 24rpx 0;
	border-bottom: 1px solid #F5F5F5;
}

.notification-item:last-child {
	border-bottom: none;
}

.notification-title {
	font-size: 28rpx;
	color: #333;
	line-height: 1.6;
}

.notification-date {
	font-size: 24rpx;
	color: #999;
	text-align: right;
}
</style>
