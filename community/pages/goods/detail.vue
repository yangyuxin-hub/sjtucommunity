<template>
	<view class="container">
		<!-- 商品图片轮播 -->
		<swiper class="goods-swiper" indicator-dots circular>
			<swiper-item v-for="(img, index) in goodsInfo.images" :key="index">
				<view class="swiper-image">
					<text class="image-emoji">{{ img }}</text>
				</view>
			</swiper-item>
		</swiper>

		<!-- 商品信息 -->
		<view class="goods-info">
			<view class="goods-header">
				<text class="goods-name">{{ goodsInfo.name }}</text>
				<view class="price-section">
					<text class="price">¥ {{ goodsInfo.price }}</text>
					<view class="tags">
						<view class="tag status-tag">{{ goodsInfo.status }}</view>
						<view class="tag category-tag">{{ goodsInfo.category }}</view>
					</view>
				</view>
			</view>

			<view class="goods-desc">
				<text>{{ goodsInfo.description }}</text>
			</view>

			<!-- 位置和标签 -->
			<view class="meta-info">
				<view class="meta-item">
					<text class="meta-icon">📍</text>
					<text class="meta-text">{{ goodsInfo.location }}</text>
				</view>
				<view class="meta-item">
					<text class="meta-icon">#</text>
					<text class="meta-text">{{ goodsInfo.tags }}</text>
				</view>
			</view>
		</view>

		<!-- 我想要按钮 -->
		<view class="action-section">
			<view class="want-btn">
				<text>我想要</text>
			</view>
		</view>

		<!-- 发布时间 -->
		<view class="publish-time">
			<text>{{ goodsInfo.publishTime }}</text>
		</view>

		<!-- 评论区 -->
		<view class="comment-section">
			<view class="section-header">
				<text class="section-title">💬 评论</text>
				<text class="add-comment">添加评论</text>
			</view>
			<view class="empty-comment">
				<text>还没评论，来当第一个吧</text>
			</view>
			<view class="load-more">
				<text>免费声明</text>
			</view>
		</view>

		<!-- 卖家信息 -->
		<view class="seller-info">
			<view class="seller-header">
				<view class="seller-avatar" :style="{ background: sellerColor }">
					<text class="avatar-emoji">{{ sellerAvatar }}</text>
				</view>
				<view class="seller-detail">
					<text class="seller-name">{{ goodsInfo.seller }}</text>
					<text class="seller-desc">查看主页</text>
				</view>
			</view>
		</view>
	</view>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { generateAvatar, generateUserColor, generateGoodsImage } from '@/utils/avatarGenerator'

const goodsInfo = ref({})
const sellerAvatar = ref('')
const sellerColor = ref('')

// 获取URL参数
const getUrlParams = () => {
	const pages = getCurrentPages()
	const currentPage = pages[pages.length - 1]
	return currentPage.options || {}
}

onMounted(() => {
	const options = getUrlParams()
	const goodsId = options.id || '1'
	console.log('商品详情页加载，ID:', goodsId)
	loadGoodsInfo(goodsId)
})

const loadGoodsInfo = (goodsId) => {
	// 模拟商品数据
	const goods = {
		'1': {
			name: '半入身 机娘',
			price: 180,
			status: '闲置中',
			category: '可刀',
			description: '核能足迹，有盒，配件应该齐全\n可变体玩车形态，双系统',
			location: '闵行校区',
			tags: '玩具/乐器',
			images: ['🤖', '🎮', '⚡'],
			seller: '卖家昵称',
			publishTime: '22分钟前'
		},
		'2': {
			name: '学术活动中心餐券',
			price: 15,
			status: '闲置中',
			category: '食品',
			description: '学术活动中心餐券，可用于食堂消费',
			location: '闵行校区',
			tags: '食品/餐券',
			images: ['🍽️', '🎫', '🍱'],
			seller: '张同学',
			publishTime: '1分钟前'
		},
		'3': {
			name: '沙发宿舍椅',
			price: 80,
			status: '闲置中',
			category: '居家',
			description: '宿舍用沙发椅，9成新，搬家出售',
			location: '闵行校区',
			tags: '居家/家具',
			images: ['🛋️', '🪑', '🏠'],
			seller: '李同学',
			publishTime: '刚刚'
		},
		'4': {
			name: '全新台灯',
			price: 45,
			status: '闲置中',
			category: '小电器',
			description: '护眼台灯，全新未拆封',
			location: '徐汇校区',
			tags: '小电器/照明',
			images: ['💡', '🔦', '✨'],
			seller: '王同学',
			publishTime: '30分钟前'
		}
	}

	goodsInfo.value = goods[goodsId] || goods['1']
	
	// 生成卖家头像
	sellerAvatar.value = generateAvatar(goodsInfo.value.seller)
	sellerColor.value = generateUserColor(goodsInfo.value.seller)
}
</script>

<style scoped>
.container {
	min-height: 100vh;
	background: #F5F5F5;
	padding-bottom: 120rpx;
}

/* 商品轮播 */
.goods-swiper {
	width: 100%;
	height: 750rpx;
	background: white;
}

.swiper-image {
	width: 100%;
	height: 100%;
	display: flex;
	align-items: center;
	justify-content: center;
	background: linear-gradient(135deg, #FFF8E1 0%, #FFE082 100%);
}

.image-emoji {
	font-size: 300rpx;
}

/* 商品信息 */
.goods-info {
	background: white;
	padding: 30rpx;
	margin-top: 20rpx;
}

.goods-header {
	margin-bottom: 24rpx;
}

.goods-name {
	font-size: 40rpx;
	font-weight: bold;
	color: #333;
	display: block;
	margin-bottom: 20rpx;
}

.price-section {
	display: flex;
	align-items: center;
	justify-content: space-between;
}

.price {
	font-size: 48rpx;
	font-weight: bold;
	color: #FF6B6B;
}

.tags {
	display: flex;
	gap: 12rpx;
}

.tag {
	padding: 8rpx 20rpx;
	border-radius: 24rpx;
	font-size: 24rpx;
	font-weight: 500;
}

.status-tag {
	background: #FFF9C4;
	color: #F57F17;
}

.category-tag {
	background: #E8F5E9;
	color: #4CAF50;
}

.goods-desc {
	padding: 24rpx 0;
	border-bottom: 1px solid #F0F0F0;
}

.goods-desc text {
	font-size: 28rpx;
	color: #666;
	line-height: 1.8;
	white-space: pre-line;
}

/* 元信息 */
.meta-info {
	padding-top: 24rpx;
	display: flex;
	flex-direction: column;
	gap: 16rpx;
}

.meta-item {
	display: flex;
	align-items: center;
	gap: 12rpx;
}

.meta-icon {
	font-size: 28rpx;
}

.meta-text {
	font-size: 26rpx;
	color: #666;
}

/* 我想要按钮 */
.action-section {
	background: white;
	padding: 30rpx;
	margin-top: 20rpx;
}

.want-btn {
	width: 100%;
	padding: 24rpx;
	background: linear-gradient(135deg, #FFC107 0%, #FFD54F 100%);
	border-radius: 48rpx;
	text-align: center;
	font-size: 32rpx;
	font-weight: bold;
	color: #333;
	box-shadow: 0 8rpx 24rpx rgba(255, 193, 7, 0.3);
}

.want-btn:active {
	opacity: 0.8;
	transform: scale(0.98);
}

/* 发布时间 */
.publish-time {
	text-align: center;
	padding: 20rpx;
	font-size: 24rpx;
	color: #999;
}

/* 评论区 */
.comment-section {
	background: white;
	padding: 30rpx;
	margin-top: 20rpx;
}

.section-header {
	display: flex;
	justify-content: space-between;
	align-items: center;
	margin-bottom: 30rpx;
}

.section-title {
	font-size: 32rpx;
	font-weight: bold;
	color: #333;
}

.add-comment {
	font-size: 26rpx;
	color: #1976D2;
}

.empty-comment {
	text-align: center;
	padding: 60rpx 0;
	color: #999;
	font-size: 28rpx;
}

.load-more {
	text-align: center;
	padding: 20rpx;
	font-size: 26rpx;
	color: #1976D2;
}

/* 卖家信息 */
.seller-info {
	background: white;
	padding: 30rpx;
	margin-top: 20rpx;
}

.seller-header {
	display: flex;
	align-items: center;
	gap: 20rpx;
}

.seller-avatar {
	width: 96rpx;
	height: 96rpx;
	border-radius: 50%;
	display: flex;
	align-items: center;
	justify-content: center;
}

.avatar-emoji {
	font-size: 56rpx;
}

.seller-detail {
	flex: 1;
	display: flex;
	flex-direction: column;
	gap: 8rpx;
}

.seller-name {
	font-size: 30rpx;
	font-weight: bold;
	color: #333;
}

.seller-desc {
	font-size: 24rpx;
	color: #999;
}
</style>
