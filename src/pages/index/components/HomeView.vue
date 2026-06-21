<template>
  <view class="home-page">
    <view class="tool-list">
      <button class="tool-card" @tap="openCopyExtract">
        <view class="tool-card__icon">
          <view class="video-glyph">
            <view class="video-glyph__film" />
            <view class="video-glyph__play" />
            <view class="video-glyph__badge" />
          </view>
        </view>
        <view class="tool-card__content">
          <text class="tool-card__title">短视频链接</text>
          <text class="tool-card__desc">支持抖音、快手、西瓜、小红书、头条、B站视频链接</text>
        </view>
        <view class="tool-card__arrow">›</view>
      </button>
    </view>
  </view>
</template>

<script setup lang="ts">
defineEmits<{
  pending: []
}>()

const openCopyExtract = () => {
  uni.navigateTo({
    url: '/pages/copy-extract/index'
  })
}
</script>

<style scoped lang="scss">
.home-page {
  min-height: 100vh;
  padding: 28rpx 28rpx 0;
  background: #f6f8fb;
}

.tool-list {
  display: flex;
  flex-direction: column;
  background: #ffffff;
  border-radius: 14rpx;
  box-shadow: 0 10rpx 30rpx rgba(16, 24, 40, 0.04);
}

.tool-card {
  position: relative;
  display: flex;
  align-items: center;
  width: 100%;
  min-height: 142rpx;
  padding: 24rpx 36rpx 24rpx 28rpx;
  text-align: left;
  background: #ffffff;
  border-radius: 14rpx;
}

.tool-card::after {
  position: absolute;
  right: 28rpx;
  bottom: 0;
  left: 28rpx;
  height: 1rpx;
  content: "";
  background: #eef0f4;
}

.tool-card__icon {
  display: flex;
  flex: 0 0 64rpx;
  align-items: center;
  justify-content: center;
  width: 64rpx;
  height: 64rpx;
  margin-right: 28rpx;
  color: #2478ff;
}

.video-glyph {
  position: relative;
  width: 60rpx;
  height: 48rpx;
}

.video-glyph__film {
  position: absolute;
  top: 0;
  left: 0;
  width: 50rpx;
  height: 46rpx;
  background: currentColor;
  border-radius: 4rpx;
}

.video-glyph__film::before {
  position: absolute;
  top: 6rpx;
  bottom: 6rpx;
  left: 8rpx;
  width: 4rpx;
  content: "";
  background:
    linear-gradient(#ffffff 0 7rpx, transparent 7rpx 12rpx, #ffffff 12rpx 19rpx, transparent 19rpx 24rpx, #ffffff 24rpx 31rpx);
  border-radius: 2rpx;
}

.video-glyph__play {
  position: absolute;
  top: 14rpx;
  left: 23rpx;
  width: 0;
  height: 0;
  border-top: 10rpx solid transparent;
  border-bottom: 10rpx solid transparent;
  border-left: 16rpx solid #ffffff;
}

.video-glyph__badge {
  position: absolute;
  right: 0;
  bottom: 1rpx;
  width: 24rpx;
  height: 24rpx;
  background: currentColor;
  border: 3rpx solid #ffffff;
  border-radius: 50%;
}

.video-glyph__badge::before,
.video-glyph__badge::after {
  position: absolute;
  content: "";
  background: #ffffff;
  border-radius: 999rpx;
}

.video-glyph__badge::before {
  top: 8rpx;
  left: 5rpx;
  width: 12rpx;
  height: 3rpx;
}

.video-glyph__badge::after {
  top: 5rpx;
  left: 9rpx;
  width: 3rpx;
  height: 12rpx;
}

.tool-card__content {
  display: flex;
  flex: 1;
  min-width: 0;
  flex-direction: column;
  gap: 10rpx;
}

.tool-card__title {
  font-size: 32rpx;
  font-weight: 500;
  line-height: 1.2;
  color: #111827;
}

.tool-card__desc {
  font-size: 26rpx;
  line-height: 1.45;
  color: #8b95a5;
}

.tool-card__arrow {
  display: flex;
  flex: 0 0 40rpx;
  align-items: center;
  justify-content: center;
  width: 40rpx;
  height: 40rpx;
  margin-left: 14rpx;
  font-family: Arial, sans-serif;
  font-size: 48rpx;
  font-weight: 700;
  line-height: 1;
  color: #2478ff;
}
</style>
