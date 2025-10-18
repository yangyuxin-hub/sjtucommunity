<template>
	<view class="container">
		<!-- 顶部操作栏 -->
		<view class="header">
			<text class="cancel-btn" @click="goBack">取消</text>
			<text class="title">发布动态</text>
			<text class="publish-btn" @click="publishPost">发布</text>
		</view>

		<!-- 内容输入区 -->
		<view class="content-section">
			<textarea 
				class="content-input"
				v-model="postContent"
				placeholder="分享新鲜事..."
				:maxlength="500"
				:auto-height="true"
			/>
			<view class="char-count">{{ postContent.length }}/500</view>
		</view>

		<!-- 图片上传区 -->
		<view class="image-section">
			<view class="image-grid">
				<view 
					v-for="(img, index) in images" 
					:key="index"
					class="image-item"
				>
					<image class="preview-image" :src="img" mode="aspectFill" />
					<view class="delete-btn" @click="deleteImage(index)">
						<text>×</text>
					</view>
				</view>
				<view 
					v-if="images.length < 9" 
					class="add-image-btn"
					@click="chooseImage"
				>
					<text class="add-icon">+</text>
					<text class="add-text">添加图片</text>
				</view>
			</view>
		</view>

		<!-- 话题选择 -->
		<view class="topic-section">
			<view class="section-title">
				<text class="title-icon">#</text>
				<text class="title-text">添加话题</text>
			</view>
			<view class="topic-list">
				<view 
					v-for="(topic, index) in topics" 
					:key="index"
					:class="['topic-item', { active: selectedTopics.includes(topic.id) }]"
					@click="toggleTopic(topic.id)"
				>
					<text class="topic-name">#{{ topic.name }}</text>
				</view>
			</view>
		</view>

		<!-- 其他选项 -->
		<view class="options-section">
			<view class="option-item" @click="selectLocation">
				<text class="option-icon">📍</text>
				<text class="option-label">添加位置</text>
				<text class="option-value">{{ location || '未选择' }}</text>
				<text class="arrow">›</text>
			</view>
			<view class="option-item" @click="selectVisibility">
				<text class="option-icon">👁️</text>
				<text class="option-label">谁可以看</text>
				<text class="option-value">{{ visibility }}</text>
				<text class="arrow">›</text>
			</view>
		</view>
	</view>
</template>

<script setup>
import { ref } from 'vue'

const postContent = ref('')
const images = ref([])
const selectedTopics = ref([])
const location = ref('')
const visibility = ref('公开')

// 话题列表
const topics = ref([
	{ id: 1, name: '校园生活' },
	{ id: 2, name: '学习交流' },
	{ id: 3, name: '美食推荐' },
	{ id: 4, name: '运动健身' },
	{ id: 5, name: '二手市场' },
	{ id: 6, name: '失物招领' },
	{ id: 7, name: '求职招聘' },
	{ id: 8, name: '社团活动' }
])

// 返回
const goBack = () => {
	uni.navigateBack()
}

// 选择图片
const chooseImage = () => {
	uni.chooseImage({
		count: 9 - images.value.length,
		sizeType: ['compressed'],
		sourceType: ['album', 'camera'],
		success: (res) => {
			images.value = [...images.value, ...res.tempFilePaths]
		}
	})
}

// 删除图片
const deleteImage = (index) => {
	images.value.splice(index, 1)
}

// 切换话题选择
const toggleTopic = (topicId) => {
	const index = selectedTopics.value.indexOf(topicId)
	if (index > -1) {
		selectedTopics.value.splice(index, 1)
	} else {
		if (selectedTopics.value.length < 3) {
			selectedTopics.value.push(topicId)
		} else {
			uni.showToast({
				title: '最多选择3个话题',
				icon: 'none'
			})
		}
	}
}

// 选择位置
const selectLocation = () => {
	uni.showActionSheet({
		itemList: ['闵行校区', '徐汇校区', '七宝校区', '不显示位置'],
		success: (res) => {
			if (res.tapIndex < 3) {
				location.value = ['闵行校区', '徐汇校区', '七宝校区'][res.tapIndex]
			} else {
				location.value = ''
			}
		}
	})
}

// 选择可见性
const selectVisibility = () => {
	uni.showActionSheet({
		itemList: ['公开', '仅好友可见', '仅自己可见'],
		success: (res) => {
			visibility.value = ['公开', '仅好友可见', '仅自己可见'][res.tapIndex]
		}
	})
}

// 发布动态
const publishPost = () => {
	if (!postContent.value.trim()) {
		uni.showToast({
			title: '请输入内容',
			icon: 'none'
		})
		return
	}

	// 构建新帖子数据
	const newPost = {
		id: Date.now(),
		username: '我',
		time: '刚刚',
		community: topics.value.find(t => selectedTopics.value.includes(t.id))?.name || '校园动态',
		circle: { 
			id: selectedTopics.value[0] || 1, 
			name: '#' + (topics.value.find(t => selectedTopics.value.includes(t.id))?.name || '校园动态')
		},
		title: '',
		content: postContent.value,
		images: images.value.map((img, idx) => ({
			type: 'emoji',
			content: ['📸', '🎨', '🌟', '✨', '🎯', '🎪', '🎭', '🎬', '🎸'][idx] || '📷',
			color: ['#E3F2FD', '#F3E5F5', '#FFF9C4', '#FFE5E5', '#E8F5E9'][idx % 5]
		})),
		likes: 0,
		comments: 0
	}

	// 使用uni.$emit发送事件到首页
	uni.$emit('newPost', newPost)

	uni.showToast({
		title: '发布成功',
		icon: 'success',
		duration: 1500,
		success: () => {
			setTimeout(() => {
				uni.navigateBack()
			}, 1500)
		}
	})
}
</script>

<style scoped>
.container {
	min-height: 100vh;
	background: #F5F5F5;
}

/* 顶部操作栏 */
.header {
	display: flex;
	justify-content: space-between;
	align-items: center;
	padding: 20rpx 30rpx;
	background: white;
	border-bottom: 1px solid #F0F0F0;
}

.cancel-btn {
	font-size: 28rpx;
	color: #666;
}

.title {
	font-size: 32rpx;
	font-weight: bold;
	color: #333;
}

.publish-btn {
	font-size: 28rpx;
	color: #FF6B6B;
	font-weight: bold;
}

/* 内容输入区 */
.content-section {
	background: white;
	padding: 30rpx;
	margin-bottom: 20rpx;
}

.content-input {
	width: 100%;
	min-height: 200rpx;
	font-size: 30rpx;
	line-height: 1.6;
	color: #333;
}

.char-count {
	text-align: right;
	font-size: 24rpx;
	color: #999;
	margin-top: 20rpx;
}

/* 图片上传区 */
.image-section {
	background: white;
	padding: 30rpx;
	margin-bottom: 20rpx;
}

.image-grid {
	display: grid;
	grid-template-columns: repeat(3, 1fr);
	gap: 20rpx;
}

.image-item {
	position: relative;
	aspect-ratio: 1;
	border-radius: 12rpx;
	overflow: hidden;
}

.preview-image {
	width: 100%;
	height: 100%;
}

.delete-btn {
	position: absolute;
	top: 8rpx;
	right: 8rpx;
	width: 48rpx;
	height: 48rpx;
	background: rgba(0, 0, 0, 0.6);
	border-radius: 50%;
	display: flex;
	align-items: center;
	justify-content: center;
	color: white;
	font-size: 40rpx;
	line-height: 1;
}

.add-image-btn {
	aspect-ratio: 1;
	background: #F8F8F8;
	border: 2rpx dashed #D0D0D0;
	border-radius: 12rpx;
	display: flex;
	flex-direction: column;
	align-items: center;
	justify-content: center;
	gap: 12rpx;
}

.add-icon {
	font-size: 60rpx;
	color: #999;
	line-height: 1;
}

.add-text {
	font-size: 24rpx;
	color: #999;
}

/* 话题选择 */
.topic-section {
	background: white;
	padding: 30rpx;
	margin-bottom: 20rpx;
}

.section-title {
	display: flex;
	align-items: center;
	gap: 12rpx;
	margin-bottom: 24rpx;
}

.title-icon {
	font-size: 32rpx;
	color: #FF6B6B;
	font-weight: bold;
}

.title-text {
	font-size: 30rpx;
	font-weight: bold;
	color: #333;
}

.topic-list {
	display: flex;
	flex-wrap: wrap;
	gap: 20rpx;
}

.topic-item {
	padding: 12rpx 24rpx;
	background: #F5F5F5;
	border: 1px solid #E0E0E0;
	border-radius: 24rpx;
	font-size: 26rpx;
	color: #666;
	transition: all 0.3s;
}

.topic-item.active {
	background: linear-gradient(135deg, #FFE5E5 0%, #FFD0D0 100%);
	border-color: #FF6B6B;
}

.topic-item.active .topic-name {
	color: #FF6B6B;
	font-weight: bold;
}

/* 其他选项 */
.options-section {
	background: white;
}

.option-item {
	display: flex;
	align-items: center;
	padding: 30rpx;
	border-bottom: 1px solid #F5F5F5;
}

.option-icon {
	font-size: 36rpx;
	margin-right: 20rpx;
}

.option-label {
	font-size: 28rpx;
	color: #333;
	flex: 1;
}

.option-value {
	font-size: 26rpx;
	color: #999;
	margin-right: 12rpx;
}

.arrow {
	font-size: 32rpx;
	color: #D0D0D0;
}
</style>
