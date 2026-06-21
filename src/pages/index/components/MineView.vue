<template>
  <view class="mine-page">
    <view class="profile">
      <view class="avatar">
        <view class="avatar__head" />
        <view class="avatar__body" />
      </view>
      <text class="profile__name">游客920570</text>
    </view>

    <view class="benefit-card">
      <view class="benefit-card__copy">
        <text class="benefit-card__title">购买权益</text>
        <text class="benefit-card__line">1、（逗音/筷手/小红署等）文案提取</text>
        <text class="benefit-card__line">2、文字转语音配音工具</text>
        <text class="benefit-card__line">3、图片去水印工具</text>
      </view>
      <button class="benefit-card__button" @tap="$emit('pending')">立即开通</button>
    </view>

    <view class="menu-list">
      <button
        v-for="item in menuItems"
        :key="item.title"
        class="menu-row"
        @tap="$emit('pending')"
      >
        <view class="menu-row__icon" :class="`menu-row__icon--${item.icon}`">
          <view v-if="item.icon === 'clock'" class="clock-glyph" />
          <view v-else class="question-glyph">?</view>
        </view>
        <text class="menu-row__title">{{ item.title }}</text>
        <text class="menu-row__arrow">›</text>
      </button>
    </view>
  </view>
</template>

<script setup lang="ts">
interface MenuItem {
  title: string
  icon: 'clock' | 'question'
}

defineEmits<{
  pending: []
}>()

const menuItems: MenuItem[] = [
  { title: '转换历史', icon: 'clock' },
  { title: '文案历史', icon: 'clock' },
  { title: '配音历史', icon: 'clock' },
  { title: '建议反馈', icon: 'question' }
]
</script>

<style scoped lang="scss">
.mine-page {
  min-height: 100vh;
  padding: 16rpx 28rpx 0;
  background: #f6f6f7;
}

.profile {
  display: flex;
  align-items: center;
  padding-top: 0;
}

.avatar {
  position: relative;
  flex: 0 0 104rpx;
  width: 104rpx;
  height: 104rpx;
  overflow: hidden;
  background: #dfe6f5;
  border-radius: 50%;
}

.avatar__head {
  position: absolute;
  top: 18rpx;
  left: 50%;
  width: 38rpx;
  height: 38rpx;
  background: #ffffff;
  border-radius: 50%;
  transform: translateX(-50%);
}

.avatar__body {
  position: absolute;
  right: 16rpx;
  bottom: -8rpx;
  left: 16rpx;
  height: 54rpx;
  background: #ffffff;
  border-radius: 52rpx 52rpx 0 0;
}

.profile__name {
  margin-left: 28rpx;
  font-size: 42rpx;
  font-weight: 700;
  line-height: 1.2;
  color: #050505;
}

.benefit-card {
  display: flex;
  align-items: center;
  min-height: 228rpx;
  margin-top: 78rpx;
  padding: 38rpx 44rpx;
  overflow: hidden;
  background:
    radial-gradient(circle at 8% 15%, rgba(255, 255, 231, 0.95), transparent 35%),
    linear-gradient(112deg, #fff6b6 0%, #ffd073 52%, #f5a623 100%);
  border-radius: 24rpx;
  box-shadow: 0 30rpx 44rpx rgba(245, 166, 35, 0.16);
}

.benefit-card__copy {
  display: flex;
  flex: 1;
  min-width: 0;
  flex-direction: column;
}

.benefit-card__title {
  margin-bottom: 12rpx;
  font-size: 32rpx;
  font-weight: 700;
  line-height: 1.2;
  color: #5c2f00;
}

.benefit-card__line {
  font-size: 25rpx;
  line-height: 1.45;
  color: #5a3922;
}

.benefit-card__button {
  flex: 0 0 210rpx;
  height: 76rpx;
  margin-left: 22rpx;
  font-size: 27rpx;
  line-height: 76rpx;
  color: #cf7a00;
  text-align: center;
  background: #ffffff;
  border-radius: 999rpx;
}

.menu-list {
  display: flex;
  flex-direction: column;
  gap: 48rpx;
  margin-top: 132rpx;
}

.menu-row {
  display: flex;
  align-items: center;
  width: 100%;
  min-height: 72rpx;
  text-align: left;
}

.menu-row__icon {
  display: flex;
  flex: 0 0 64rpx;
  align-items: center;
  justify-content: center;
  width: 64rpx;
  height: 64rpx;
  margin-right: 28rpx;
  color: #293445;
  background: #ffffff;
  border-radius: 50%;
}

.menu-row__title {
  flex: 1;
  min-width: 0;
  font-size: 30rpx;
  line-height: 1.2;
  color: #111111;
}

.menu-row__arrow {
  width: 32rpx;
  font-family: Arial, sans-serif;
  font-size: 58rpx;
  line-height: 1;
  color: #273244;
  text-align: right;
}

.clock-glyph {
  position: relative;
  width: 38rpx;
  height: 38rpx;
  border: 4rpx solid currentColor;
  border-radius: 50%;
}

.clock-glyph::before {
  position: absolute;
  top: 5rpx;
  left: 15rpx;
  width: 4rpx;
  height: 13rpx;
  content: "";
  background: currentColor;
  border-radius: 999rpx;
}

.clock-glyph::after {
  position: absolute;
  top: 17rpx;
  left: 16rpx;
  width: 14rpx;
  height: 4rpx;
  content: "";
  background: #2478ff;
  border-radius: 999rpx;
  transform: rotate(38deg);
  transform-origin: left center;
}

.question-glyph {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 38rpx;
  height: 38rpx;
  font-size: 26rpx;
  font-weight: 700;
  line-height: 1;
  border: 4rpx solid currentColor;
  border-radius: 50%;
}
</style>
