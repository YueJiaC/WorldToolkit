<template>
  <view class="result-page">
    <view class="nav-bar">
      <button class="nav-back" @tap="goBack">
        <view class="nav-back__icon" />
      </button>
      <text class="nav-title">处理结果</text>
      <view class="nav-actions">
        <text class="nav-actions__dot">•••</text>
        <view class="nav-actions__divider" />
        <view class="nav-actions__circle" />
      </view>
    </view>

    <view class="page-body">
      <view class="text-card">
        <text class="text-card__content">{{ record?.text || '' }}</text>
        <text class="text-card__count">{{ charCount }}字</text>
      </view>

      <button class="primary-button" @tap="copyResult">复制结果内容</button>
      <button class="secondary-button" @tap="showUnavailable">文案改写</button>
      <button class="secondary-button" @tap="showUnavailable">开始配音</button>
    </view>
  </view>
</template>

<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import {
  copyTextToClipboard,
  getCurrentExtractRecord,
  type ExtractRecord
} from '@/utils/extract'

const record = ref<ExtractRecord | null>(null)

const charCount = computed(() => record.value?.text?.length || 0)

onMounted(() => {
  record.value = getCurrentExtractRecord()
})

const goBack = () => {
  uni.navigateBack()
}

const showUnavailable = () => {
  uni.showToast({
    title: '功能未开启',
    icon: 'none'
  })
}

const copyResult = async () => {
  if (!record.value?.text) {
    uni.showToast({
      title: '暂无可复制内容',
      icon: 'none'
    })
    return
  }

  try {
    await copyTextToClipboard(record.value.text)
    uni.showToast({
      title: '已复制',
      icon: 'none'
    })
  } catch {
    uni.showToast({
      title: '复制失败',
      icon: 'none'
    })
  }
}
</script>

<style scoped lang="scss">
.result-page {
  min-height: 100vh;
  background: #f3f6fc;
}

.nav-bar {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  height: 88rpx;
  padding: 0 20rpx;
  background: #ffffff;
}

.nav-back {
  position: absolute;
  left: 18rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 52rpx;
  height: 52rpx;
  background: transparent;
}

.nav-back__icon {
  width: 24rpx;
  height: 24rpx;
  border-top: 4rpx solid #111111;
  border-left: 4rpx solid #111111;
  transform: rotate(45deg);
}

.nav-title {
  font-size: 31rpx;
  font-weight: 500;
  line-height: 1;
  color: #111111;
}

.nav-actions {
  position: absolute;
  right: 18rpx;
  display: flex;
  align-items: center;
  height: 56rpx;
  padding: 0 18rpx;
  color: #111111;
  background: #ffffff;
  border: 1rpx solid #e3e5e8;
  border-radius: 999rpx;
  gap: 16rpx;
}

.nav-actions__dot {
  font-size: 30rpx;
  font-weight: 700;
  line-height: 1;
}

.nav-actions__divider {
  width: 1rpx;
  height: 34rpx;
  background: #d8dbe0;
}

.nav-actions__circle {
  width: 24rpx;
  height: 24rpx;
  border: 5rpx solid currentColor;
  border-radius: 50%;
}

.page-body {
  padding: 28rpx 18rpx 0;
}

.text-card {
  position: relative;
  min-height: 340rpx;
  padding: 28rpx 28rpx 56rpx;
  background: #ffffff;
  border-radius: 18rpx;
}

.text-card__content {
  display: block;
  font-size: 30rpx;
  line-height: 1.5;
  color: #132238;
  white-space: pre-wrap;
}

.text-card__count {
  position: absolute;
  right: 28rpx;
  bottom: 18rpx;
  font-size: 26rpx;
  color: #334155;
}

.primary-button,
.secondary-button {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: 98rpx;
  margin-top: 24rpx;
  font-size: 30rpx;
  border-radius: 12rpx;
}

.primary-button {
  color: #ffffff;
  background: #2478ff;
}

.secondary-button {
  color: #2478ff;
  background: #ffffff;
}
</style>
