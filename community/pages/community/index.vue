<template>
	<view class="container">
		<!-- 搜索栏 -->
		<view class="search-bar">
			<view class="search-input">
				<text class="search-icon">🔍</text>
				<text class="search-placeholder">搜索交大人的闲置</text>
			</view>
			<view class="more-btn">
				<text>⚙️</text>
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

		<!-- 标签区域 - 横向网格 -->
		<view class="tags-wrapper">
			<!-- 标签标题行 -->
			<view class="tags-title-row">
				<view class="title-left">
					<view class="title-icon"></view>
					<text class="title-text">标签</text>
				</view>
				<text class="expand-text">展开</text>
			</view>
			
			<!-- 标签网格 -->
			<view class="tags-grid">
				<view 
					v-for="(category, index) in categories.slice(0, 5)" 
					:key="index"
					:class="['tag-btn', { active: currentCategory === index }]"
					@click="switchCategory(index)"
				>
					<text>{{ category.name }}</text>
				</view>
			</view>
		</view>

		<!-- 商品列表区域 -->
		<view class="category-section">
			<view class="section-header">
				<view class="section-title">
					<view class="title-bar"></view>
					<text class="title-text">闲置</text>
				</view>
				<view class="more-link">
					<text>查看更多</text>
					<text class="arrow">›</text>
				</view>
			</view>

			<!-- 商品列表 -->
			<scroll-view scroll-y class="goods-list">
				<view 
					v-for="item in goodsList" 
					:key="item.id"
					class="goods-card"
					@click="goToGoodsDetail(item.id)"
				>
					<view class="goods-image">
						<text class="goods-emoji">{{ generateGoodsImage(item.title) }}</text>
					</view>
					<view class="goods-info">
						<text class="goods-title">{{ item.title }}</text>
						<view class="goods-meta">
							<text class="location">📍 {{ item.location }}</text>
						</view>
						<view class="goods-footer">
							<text class="price">¥ {{ item.price }}</text>
							<text class="time">{{ item.time }}</text>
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
import { generateGoodsImage } from '@/utils/avatarGenerator'

const tabs = ref(['广场', '闲置', '求物', '我的'])
const currentTab = ref(1)

const categories = ref([
	{ name: '全部' },
	{ name: '书籍' },
	{ name: '数码' },
	{ name: '居家' },
	{ name: '食品' }
])
const currentCategory = ref(0)

const goodsList = ref([
	{
		id: 1,
		title: '学术活动中心餐券',
		image: '/static/logo.png',
		location: '闵行校区',
		price: 15,
		time: '1分钟前'
	},
	{
		id: 2,
		title: '沙发宿舍椅',
		image: '/static/logo.png',
		location: '闵行校区',
		price: 80,
		time: '刚刚'
	},
	{
		id: 3,
		title: '罗森打火机',
		image: '/static/logo.png',
		location: '闵行校区',
		price: 1,
		time: '12分钟前'
	},
	{
		id: 4,
		title: '全新台灯',
		image: '/static/logo.png',
		location: '徐汇校区',
		price: 45,
		time: '30分钟前'
	}
])

const switchTab = (index) => {
	currentTab.value = index
	// 如果切换到求物Tab，跳转到求物页面
	if (index === 2) {
		uni.navigateTo({
			url: '/pages/want/index'
		})
	}
}

const switchCategory = (index) => {
	currentCategory.value = index
	console.log('切换分类:', categories.value[index].name)
}

const goToGoodsDetail = (goodsId) => {
	console.log('查看商品详情，ID:', goodsId)
	uni.navigateTo({
		url: `/pages/goods/detail?id=${goodsId}`,
		fail: (err) => {
			console.error('跳转失败:', err)
		}
	})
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
	border-bottom: 1px solid #F0F0F0;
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
	background: #FFC107;
	border-radius: 3rpx;
}

/* 标签区域 - 横向网格 */
.tags-wrapper {
	background: white;
	padding: 30rpx;
	margin-top: 20rpx;
}

.tags-title-row {
	display: flex;
	justify-content: space-between;
	align-items: center;
	margin-bottom: 24rpx;
}

.title-left {
	display: flex;
	align-items: center;
	gap: 12rpx;
}

.title-icon {
	width: 6rpx;
	height: 28rpx;
	background: #FFC107;
	border-radius: 3rpx;
}

.title-text {
	font-size: 32rpx;
	font-weight: bold;
	color: #333;
}

.expand-text {
	font-size: 26rpx;
	color: #999;
}

.tags-grid {
	display: flex;
	flex-wrap: wrap;
	gap: 20rpx;
}

.tag-btn {
	padding: 12rpx 32rpx;
	background: #F5F5F5;
	border: 1px solid #E0E0E0;
	border-radius: 8rpx;
	font-size: 28rpx;
	color: #666;
	transition: all 0.3s;
}

.tag-btn.active {
	background: #FFC107;
	border-color: #FFC107;
	color: #333;
	font-weight: bold;
}

.tag-btn:active {
	transform: scale(0.95);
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
	background: #FFC107;
	border-radius: 3rpx;
}

.title-text {
	font-size: 36rpx;
	font-weight: bold;
	color: #333;
}

.more-link {
	display: flex;
	align-items: center;
	gap: 8rpx;
	font-size: 26rpx;
	color: #999;
}

.arrow {
	font-size: 36rpx;
}

/* 商品列表 */
.goods-list {
	height: calc(100vh - 400rpx);
}

.goods-card {
	display: flex;
	gap: 20rpx;
	padding: 24rpx;
	background: white;
	border-radius: 16rpx;
	margin-bottom: 20rpx;
	box-shadow: 0 2rpx 8rpx rgba(0, 0, 0, 0.04);
	transition: all 0.3s;
	cursor: pointer;
}

.goods-card:active {
	transform: scale(0.98);
	box-shadow: 0 4rpx 16rpx rgba(0, 0, 0, 0.08);
}

.goods-image {
	width: 200rpx;
	height: 200rpx;
	border-radius: 12rpx;
	background: linear-gradient(135deg, #FFF8E1 0%, #FFE082 100%);
	flex-shrink: 0;
	display: flex;
	align-items: center;
	justify-content: center;
}

.goods-emoji {
	font-size: 100rpx;
}

.goods-info {
	flex: 1;
	display: flex;
	flex-direction: column;
	justify-content: space-between;
}

.goods-title {
	font-size: 32rpx;
	font-weight: bold;
	color: #333;
	margin-bottom: 16rpx;
}

.goods-meta {
	margin-bottom: 16rpx;
}

.location {
	font-size: 24rpx;
	color: #999;
}

.goods-footer {
	display: flex;
	justify-content: space-between;
	align-items: center;
}

.price {
	font-size: 36rpx;
	font-weight: bold;
	color: #FF6B6B;
}

.time {
	font-size: 24rpx;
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
	font-size: 60rpx;
	color: white;
	font-weight: 300;
}
</style>
