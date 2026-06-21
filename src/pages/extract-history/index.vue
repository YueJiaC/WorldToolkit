<template>
  <view class="history-page">
    <view class="nav-bar">
      <button class="nav-back" @tap="goBack">
        <view class="nav-back__icon" />
      </button>
      <text class="nav-title">文案提取历史</text>
      <view class="nav-actions">
        <text class="nav-actions__dot">•••</text>
        <view class="nav-actions__divider" />
        <view class="nav-actions__circle" />
      </view>
    </view>

    <view class="page-body">
      <view v-if="records.length" class="history-list">
        <view v-for="item in records" :key="item.id" class="history-item">
          <text class="history-item__text">{{ item.text }}</text>
          <view class="history-item__footer">
            <text class="history-item__meta">时长：{{ item.durationSeconds || 0 }}秒</text>
            <view class="history-item__actions">
              <button class="mini-button mini-button--primary" @tap="showUnavailable">去配音</button>
              <button class="mini-button mini-button--primary" @tap="showUnavailable">文案改写</button>
              <button class="mini-button mini-button--primary" @tap="copyItem(item.text)">复制内容</button>
            </view>
          </view>
        </view>
      </view>

      <view v-else class="empty-state">
        <text class="empty-state__text">暂无最近 7 天的提取记录</text>
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { onShow } from '@dcloudio/uni-app'
import { copyTextToClipboard, getRecentExtractRecords, type ExtractRecord } from '@/utils/extract'

const records = ref<ExtractRecord[]>([])

const refresh = () => {
  records.value = getRecentExtractRecords()
}

// #ifdef MP-WEIXIN || H5 || APP-PLUS
onShow(() => {
  refresh()
})
// #endif

const goBack = () => {
  uni.navigateBack()
}

const showUnavailable = () => {
  uni.showToast({
    title: '功能未开启',
    icon: 'none'
  })
}

const copyItem = async (text: string) => {
  try {
    await copyTextToClipboard(text)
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
.history-page {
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
  padding: 18rpx 12rpx 0;
}

.history-list {
  display: flex;
  flex-direction: column;
  gap: 16rpx;
}

.history-item {
  padding: 22rpx 18rpx 18rpx;
  background: #ffffff;
  border-radius: 14rpx;
}

.history-item__text {
  display: block;
  overflow: hidden;
  font-size: 28rpx;
  line-height: 1.42;
  color: #2563eb;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.history-item__footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-top: 18rpx;
  gap: 12rpx;
}

.history-item__meta {
  flex: 0 0 auto;
  font-size: 24rpx;
  color: #94a3b8;
}

.history-item__actions {
  display: flex;
  flex: 1;
  justify-content: flex-end;
  gap: 10rpx;
}

.mini-button {
  display: flex;
  align-items: center;
  justify-content: center;
  height: 62rpx;
  padding: 0 18rpx;
  font-size: 24rpx;
  line-height: 1;
  border-radius: 10rpx;
}

.mini-button--primary {
  color: #ffffff;
  background: #2478ff;
}

.empty-state {
  padding: 120rpx 0;
  text-align: center;
}

.empty-state__text {
  font-size: 28rpx;
  color: #94a3b8;
}
</style>
