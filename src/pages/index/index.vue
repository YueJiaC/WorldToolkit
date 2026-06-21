<template>
  <view class="app-shell">
    <view class="page-stage">
      <HomeView v-if="activeTab === 'home'" @pending="showPendingToast" />
      <MineView v-else @pending="showPendingToast" />
    </view>

    <view class="bottom-tabs">
      <button
        v-for="tab in tabs"
        :key="tab.key"
        class="tab-button"
        :class="{ 'tab-button--active': activeTab === tab.key }"
        @tap="activeTab = tab.key"
      >
        <view class="tab-icon">
          <view v-if="tab.key === 'home'" class="home-glyph" />
          <view v-else class="mine-glyph">
            <view class="mine-glyph__head" />
            <view class="mine-glyph__body" />
          </view>
        </view>
        <text class="tab-label">{{ tab.label }}</text>
      </button>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import HomeView from './components/HomeView.vue'
import MineView from './components/MineView.vue'

type TabKey = 'home' | 'mine'

interface TabItem {
  key: TabKey
  label: string
}

const activeTab = ref<TabKey>('home')

const tabs: TabItem[] = [
  { key: 'home', label: '首页' },
  { key: 'mine', label: '我的' }
]

const showPendingToast = () => {
  uni.showToast({
    title: '功能暂未开发',
    icon: 'none'
  })
}
</script>

<style lang="scss">
.app-shell {
  min-height: 100vh;
  background: #f6f8fb;
}

.page-stage {
  min-height: 100vh;
  padding-bottom: calc(132rpx + env(safe-area-inset-bottom));
}

.bottom-tabs {
  position: fixed;
  right: 0;
  bottom: 0;
  left: 0;
  z-index: 20;
  display: flex;
  height: calc(104rpx + env(safe-area-inset-bottom));
  padding-bottom: env(safe-area-inset-bottom);
  background: #101010;
  border-top: 1rpx solid rgba(255, 255, 255, 0.08);
  box-shadow: 0 -8rpx 22rpx rgba(0, 0, 0, 0.22);
}

.tab-button {
  display: flex;
  flex: 1;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-width: 0;
  height: 104rpx;
  padding: 0;
  margin: 0;
  background: #101010;
  border: 0;
  border-radius: 0;
  outline: 0;
  color: #6f6f6f;
  gap: 6rpx;
  line-height: 1;
  appearance: none;
}

.tab-button::after {
  border: 0;
}

.tab-button:active {
  background: #101010;
  color: #ffffff;
}

.tab-button--active {
  background: #101010;
  color: #ffffff;
}

.tab-icon {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 42rpx;
  height: 42rpx;
}

.home-glyph {
  position: relative;
  width: 32rpx;
  height: 28rpx;
  background: currentColor;
  border-radius: 10rpx 10rpx 8rpx 8rpx;
}

.home-glyph::before {
  position: absolute;
  top: -9rpx;
  left: 3rpx;
  width: 24rpx;
  height: 24rpx;
  content: "";
  background: currentColor;
  border-radius: 6rpx;
  transform: rotate(45deg);
}

.home-glyph::after {
  position: absolute;
  right: 8rpx;
  bottom: 7rpx;
  left: 8rpx;
  height: 5rpx;
  content: "";
  background: #101010;
  border-radius: 999rpx;
}

.mine-glyph {
  position: relative;
  width: 34rpx;
  height: 38rpx;
}

.mine-glyph__head {
  width: 18rpx;
  height: 18rpx;
  margin: 0 auto;
  background: currentColor;
  border-radius: 50%;
}

.mine-glyph__body {
  position: absolute;
  right: 0;
  bottom: 0;
  left: 0;
  height: 18rpx;
  background: currentColor;
  border-radius: 14rpx 14rpx 8rpx 8rpx;
}

.tab-label {
  display: block;
  font-size: 24rpx;
  line-height: 1;
}
</style>
