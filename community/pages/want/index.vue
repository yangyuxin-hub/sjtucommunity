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
					v-for="(category, index) in categories" 
					:key="index"
					:class="['tag-btn', { active: currentCategory === index }]"
					@click="switchCategory(index)"
				>
					<text>{{ category.name }}</text>
				</view>
			</view>
		</view>

		<!-- 求物列表 -->
		<view class="want-list">
			<view 
				v-for="item in wantList" 
				:key="item.id"
				class="want-card"
				@click="goToWantDetail(item.id)"
			>
				<!-- 左侧图标 -->
				<view class="want-icon">
					<text class="icon-emoji">{{ item.icon }}</text>
				</view>

				<!-- 中间内容 -->
				<view class="want-content">
					<text class="want-title">{{ item.title }}</text>
					<text class="want-desc">{{ item.description }}</text>
					<view class="want-tags">
						<text 
							v-for="(tag, idx) in item.tags" 
							:key="idx"
							class="tag"
						>
							#{{ tag }}
						</text>
					</view>
					<view class="want-footer">
						<view class="status-tag">{{ item.status }}</view>
						<text class="location">{{ item.location }}</text>
						<text class="time">{{ item.time }}</text>
					</view>
				</view>

				<!-- 右侧箭头 -->
				<view class="arrow-icon">
					<text>→</text>
				</view>
			</view>
		</view>

		<!-- 悬浮发布按钮 -->
		<view class="fab">
			<text class="fab-icon">+</text>
		</view>
	</view>
</template>

<script setup>
import { ref } from 'vue'

const tabs = ref(['广场', '闲置', '求物', '我的'])
const currentTab = ref(2) // 默认选中求物

const categories = ref([
	{ name: '全部' },
	{ name: '书籍' },
	{ name: '数码' },
	{ name: '居家' },
	{ name: '食品' }
])
const currentCategory = ref(0)

const wantList = ref([
	{
		id: 1,
		icon: '🙏',
		title: '手机国补',
		description: '想给家里买个手机，有出国补资格的联系我',
		tags: ['数码'],
		status: '求物中',
		location: '闵行校区',
		time: '1小时前'
	},
	{
		id: 2,
		icon: '🙏',
		title: '有偿求学术英语写作真题和复习资料',
		description: '马上要考试了，求学术英语写作的真题和复习资料，有偿',
		tags: ['书籍', '其它'],
		status: '求物中',
		location: '闵行校区',
		time: '5小时前'
	},
	{
		id: 3,
		icon: '📋',
		title: '问卷/志愿者招募',
		description: '为了毕业，我们正在制作一本关注大学生心理健康的杂志...',
		tags: ['人才'],
		status: '求物中',
		location: '闵行校区',
		time: '13小时前'
	},
	{
		id: 4,
		icon: '🙏',
		title: '求购二手自行车',
		description: '想买一辆二手自行车代步，9成新以上，价格200以内',
		tags: ['居家'],
		status: '求物中',
		location: '徐汇校区',
		time: '1天前'
	}
])

const switchTab = (index) => {
	currentTab.value = index
	// 如果切换到其他Tab，跳转到对应页面
	if (index === 0) {
		uni.switchTab({ url: '/pages/index/index' })
	} else if (index === 1) {
		uni.switchTab({ url: '/pages/community/index' })
	} else if (index === 3) {
		uni.switchTab({ url: '/pages/profile/index' })
	}
}

const switchCategory = (index) => {
	currentCategory.value = index
	console.log('切换分类:', categories.value[index].name)
}

const goToWantDetail = (wantId) => {
	console.log('查看求物详情，ID:', wantId)
	// 可以跳转到求物详情页
	uni.showToast({
		title: '求物详情开发中',
		icon: 'none'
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
	background: #4CAF50;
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
	background: #4CAF50;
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
	background: #4CAF50;
	border-color: #4CAF50;
	color: white;
	font-weight: bold;
}

.tag-btn:active {
	transform: scale(0.95);
}

/* 求物列表 */
.want-list {
	padding: 0 30rpx 30rpx;
}

.want-card {
	background: white;
	border-radius: 16rpx;
	padding: 30rpx;
	margin-bottom: 20rpx;
	display: flex;
	align-items: flex-start;
	gap: 24rpx;
	box-shadow: 0 2rpx 8rpx rgba(0, 0, 0, 0.04);
	transition: all 0.3s;
}

.want-card:active {
	transform: scale(0.98);
	box-shadow: 0 4rpx 16rpx rgba(0, 0, 0, 0.08);
}

.want-icon {
	width: 80rpx;
	height: 80rpx;
	background: linear-gradient(135deg, #E8F5E9 0%, #C8E6C9 100%);
	border-radius: 50%;
	display: flex;
	align-items: center;
	justify-content: center;
	flex-shrink: 0;
}

.icon-emoji {
	font-size: 48rpx;
}

.want-content {
	flex: 1;
	display: flex;
	flex-direction: column;
	gap: 12rpx;
}

.want-title {
	font-size: 32rpx;
	font-weight: bold;
	color: #333;
	line-height: 1.4;
}

.want-desc {
	font-size: 26rpx;
	color: #666;
	line-height: 1.6;
	overflow: hidden;
	text-overflow: ellipsis;
	display: -webkit-box;
	-webkit-line-clamp: 2;
	-webkit-box-orient: vertical;
}

.want-tags {
	display: flex;
	gap: 12rpx;
	flex-wrap: wrap;
}

.tag {
	font-size: 24rpx;
	color: #4CAF50;
}

.want-footer {
	display: flex;
	align-items: center;
	gap: 20rpx;
	font-size: 24rpx;
	color: #999;
}

.status-tag {
	padding: 6rpx 16rpx;
	background: #4CAF50;
	color: white;
	border-radius: 24rpx;
	font-size: 22rpx;
}

.arrow-icon {
	font-size: 32rpx;
	color: #999;
	align-self: center;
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
