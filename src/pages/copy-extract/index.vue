<template>
  <view class="extract-page">
    <view class="nav-bar">
      <button class="nav-back" @tap="goBack">
        <view class="nav-back__icon" />
      </button>
      <text class="nav-title">文案提取</text>
      <view class="nav-actions">
        <text class="nav-actions__dot">•••</text>
        <view class="nav-actions__divider" />
        <view class="nav-actions__circle" />
      </view>
    </view>

    <view class="page-body">
      <textarea
        v-model="linkText"
        class="link-input"
        maxlength="-1"
        auto-height="false"
        placeholder="复制短视频链接粘贴到这里；点击【文案提取】按钮进行文案提取；"
        placeholder-class="link-input__placeholder"
      />

      <button class="language-row" @tap="showLanguageSheet = true">
        <text class="language-row__label">选择语言</text>
        <view class="language-row__right">
          <text class="language-row__value">{{ selectedLanguage }}</text>
          <text class="language-row__arrow">›</text>
        </view>
      </button>

      <view class="rule-tip">
        <text class="rule-tip__icon">?</text>
        <text class="rule-tip__text">请自觉遵守平台链接导入规范</text>
      </view>

      <view class="action-row">
        <button class="action-button action-button--secondary" @tap="pasteLink">粘贴链接</button>
        <button
          class="action-button action-button--primary"
          :class="{ 'action-button--loading': isExtracting }"
          :disabled="isExtracting"
          @tap="extractCopy"
        >
          {{ isExtracting ? '正在提取...' : '开始提取文案' }}
        </button>
      </view>

      <button class="history-link" @tap="goHistory">文案提取历史记录</button>
    </view>

    <view v-if="showLanguageSheet" class="sheet-mask" @tap="showLanguageSheet = false">
      <view class="language-sheet" @tap.stop>
        <view class="sheet-header">
          <text class="sheet-title">选择识别语言</text>
          <button class="sheet-close" @tap="showLanguageSheet = false">×</button>
        </view>

        <scroll-view class="language-list" scroll-y>
          <button
            v-for="language in languages"
            :key="language"
            class="language-option"
            :class="{ 'language-option--active': selectedLanguage === language }"
            @tap="selectLanguage(language)"
          >
            <text class="language-option__label">{{ language }}</text>
            <text v-if="selectedLanguage === language" class="language-option__check">✓</text>
          </button>
        </scroll-view>
      </view>
    </view>

    <view v-if="loadingPercent > 0 && loadingPercent < 100" class="loading-mask">
      <view class="loading-card">
        <view class="loading-spinner" />
        <text class="loading-text">已提取 {{ loadingPercent }}%</text>
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { onBeforeUnmount, ref } from 'vue'
import {
  formatExtractText,
  saveExtractRecord,
  setCurrentExtractRecord,
  type ExtractRecord
} from '@/utils/extract'

const EXTRACT_API_URL = 'http://106.55.22.13/api/extract'

const SUPPORTED_PLATFORM_HOSTS = [
  'douyin.com',
  'iesdouyin.com',
  'kuaishou.com',
  'gifshow.com',
  'ixigua.com',
  'xigua.com',
  'xiaohongshu.com',
  'xhslink.com',
  'toutiao.com',
  'bilibili.com',
  'b23.tv'
]

interface ExtractResponse {
  id: string
  sourceUrl: string
  language: string
  platform: string
  text: string
  durationSeconds?: number
  sourceType: string
}

const languages = [
  '中文普通话(少量英语)',
  '中英粤',
  '粤语',
  '英语',
  '中文医疗引擎',
  '日语',
  '韩语',
  '越南语',
  '马来语',
  '印度尼西亚语',
  '菲律宾语',
  '泰语',
  '葡萄牙语',
  '土耳其语',
  '阿拉伯语',
  '西班牙语',
  '印地语',
  '法语',
  '德语'
]

const linkText = ref('')
const selectedLanguage = ref(languages[0])
const showLanguageSheet = ref(false)
const isExtracting = ref(false)
const loadingPercent = ref(0)
let loadingTimer: number | null = null

const goBack = () => {
  const pages = getCurrentPages()

  if (pages.length > 1) {
    uni.navigateBack()
    return
  }

  uni.reLaunch({
    url: '/pages/index/index'
  })
}

const goHistory = () => {
  uni.navigateTo({
    url: '/pages/extract-history/index'
  })
}

const selectLanguage = (language: string) => {
  selectedLanguage.value = language
  showLanguageSheet.value = false
}

const showUnavailable = () => {
  uni.showToast({
    title: '功能未开启',
    icon: 'none'
  })
}

const applyClipboardText = (data: string) => {
  const content = data.trim()

  if (!content) {
    uni.showToast({
      title: '剪切板暂无内容',
      icon: 'none'
    })
    return false
  }

  linkText.value = content
  return true
}

const readClipboardByUni = () => {
  uni.getClipboardData({
    success: ({ data }) => {
      applyClipboardText(data)
    },
    fail: () => {
      uni.showToast({
        title: '请手动粘贴链接',
        icon: 'none'
      })
    }
  })
}

const pasteLink = () => {
  // #ifdef H5
  const clipboard = navigator?.clipboard

  if (clipboard?.readText) {
    clipboard
      .readText()
      .then((text) => {
        applyClipboardText(text)
      })
      .catch(() => {
        readClipboardByUni()
      })
    return
  }
  // #endif

  readClipboardByUni()
}

const startLoading = () => {
  loadingPercent.value = 1
  if (loadingTimer) clearInterval(loadingTimer)

  loadingTimer = setInterval(() => {
    if (loadingPercent.value < 92) {
      loadingPercent.value += loadingPercent.value < 50 ? 2 : 1
    }
  }, 220) as unknown as number
}

const stopLoading = (finalPercent = 100) => {
  if (loadingTimer) {
    clearInterval(loadingTimer)
    loadingTimer = null
  }
  loadingPercent.value = finalPercent
}

const buildRecord = (data: ExtractResponse): ExtractRecord => {
  return {
    ...data,
    text: formatExtractText(data.text),
    createdAt: Date.now()
  }
}

const extractVideoUrl = (text: string) => {
  const match = text.match(/https?:\/\/[^\s<>"'，。！？；、\u3000]+/i)
  return (match?.[0] || '').replace(/[)\]}）】》,.，。!！?？;；:：]+$/g, '')
}

const isSupportedPlatformUrl = (url: string) => {
  try {
    const host = new URL(url).hostname.toLowerCase()
    return SUPPORTED_PLATFORM_HOSTS.some((domain) => host === domain || host.endsWith(`.${domain}`))
  } catch {
    return false
  }
}

const extractCopy = () => {
  const sourceText = linkText.value.trim()
  const sourceUrl = extractVideoUrl(sourceText)

  if (!sourceText || !sourceUrl) {
    uni.showToast({
      title: '请输入或粘贴视频链接',
      icon: 'none'
    })
    return
  }

  if (!/^https?:\/\//i.test(sourceUrl)) {
    uni.showToast({
      title: '请输入有效视频链接',
      icon: 'none'
    })
    return
  }

  if (!isSupportedPlatformUrl(sourceUrl)) {
    uni.showToast({
      title: '暂不支持该平台链接',
      icon: 'none'
    })
    return
  }

  isExtracting.value = true
  startLoading()

  uni.request<ExtractResponse | { code?: string; message?: string }>({
    url: EXTRACT_API_URL,
    method: 'POST',
    timeout: 1800000,
    header: {
      'content-type': 'application/json'
    },
    data: {
      sourceUrl,
      language: selectedLanguage.value
    },
    success: ({ statusCode, data }) => {
      if (statusCode >= 200 && statusCode < 300 && 'text' in data) {
        const record = buildRecord(data)
        saveExtractRecord(record)
        setCurrentExtractRecord(record)
        stopLoading(100)
        uni.redirectTo({
          url: '/pages/extract-result/index'
        })
        return
      }

      stopLoading(0)
      uni.showToast({
        title: ('message' in data && data.message) || '提取失败',
        icon: 'none'
      })
    },
    fail: () => {
      stopLoading(0)
      uni.showToast({
        title: '服务器连接失败',
        icon: 'none'
      })
    },
    complete: () => {
      isExtracting.value = false
    }
  })
}

onBeforeUnmount(() => {
  if (loadingTimer) {
    clearInterval(loadingTimer)
    loadingTimer = null
  }
})
</script>

<style scoped lang="scss">
.extract-page {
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

.link-input {
  width: 100%;
  height: 252rpx;
  min-height: 252rpx;
  padding: 34rpx 34rpx;
  font-size: 30rpx;
  line-height: 1.35;
  color: #202938;
  background: #ffffff;
  border-radius: 18rpx;
}

.link-input__placeholder {
  color: #7c838d;
}

.language-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  height: 76rpx;
  margin-top: 40rpx;
  padding: 0 12rpx;
  font-size: 28rpx;
  line-height: 1;
  text-align: left;
  background: #ffffff;
  border-radius: 12rpx;
}

.language-row__label {
  color: #202124;
}

.language-row__right {
  display: flex;
  align-items: center;
  min-width: 0;
  color: #202124;
}

.language-row__value {
  max-width: 390rpx;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.language-row__arrow {
  margin-left: 12rpx;
  font-family: Arial, sans-serif;
  font-size: 44rpx;
  font-weight: 700;
  color: #a6adb8;
}

.rule-tip {
  display: flex;
  align-items: center;
  height: 44rpx;
  padding: 0 8rpx;
  color: #b3b8c2;
}

.rule-tip__icon {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 30rpx;
  height: 30rpx;
  margin-right: 14rpx;
  font-size: 22rpx;
  font-weight: 700;
  line-height: 1;
  color: #737b88;
  border: 3rpx solid #737b88;
  border-radius: 50%;
}

.rule-tip__text {
  font-size: 26rpx;
  line-height: 1;
}

.action-row {
  display: flex;
  gap: 16rpx;
}

.action-button {
  display: flex;
  flex: 1;
  align-items: center;
  justify-content: center;
  height: 98rpx;
  font-size: 30rpx;
  line-height: 1;
  border-radius: 12rpx;
}

.action-button--secondary {
  color: #2478ff;
  background: #ffffff;
}

.action-button--primary {
  color: #ffffff;
  background: #2478ff;
}

.action-button--loading {
  opacity: 0.72;
}

.history-link {
  display: block;
  width: fit-content;
  margin: 104rpx auto 0;
  font-size: 28rpx;
  line-height: 1;
  color: #2478ff;
  background: transparent;
}

.sheet-mask {
  position: fixed;
  inset: 0;
  z-index: 50;
  display: flex;
  align-items: flex-end;
  background: rgba(0, 0, 0, 0.58);
}

.language-sheet {
  width: 100%;
  max-height: 66vh;
  padding-bottom: env(safe-area-inset-bottom);
  overflow: hidden;
  background: #ffffff;
}

.sheet-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 96rpx;
  padding: 0 20rpx;
  border-bottom: 1rpx solid #edf0f3;
}

.sheet-title {
  font-size: 28rpx;
  font-weight: 700;
  color: #111827;
}

.sheet-close {
  width: 56rpx;
  height: 56rpx;
  font-size: 42rpx;
  line-height: 52rpx;
  color: #8b95a5;
  text-align: center;
  background: transparent;
}

.language-list {
  max-height: calc(66vh - 96rpx);
}

.language-option {
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  height: 86rpx;
  padding: 0 20rpx;
  font-size: 28rpx;
  line-height: 1;
  color: #111827;
  text-align: left;
  background: #ffffff;
  border-bottom: 1rpx solid #edf0f3;
}

.language-option--active {
  color: #2478ff;
  font-weight: 700;
}

.language-option__label {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.language-option__check {
  flex: 0 0 auto;
  margin-left: 20rpx;
  font-size: 32rpx;
  font-weight: 700;
}

.loading-mask {
  position: fixed;
  inset: 0;
  z-index: 60;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(0, 0, 0, 0.42);
}

.loading-card {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  width: 214rpx;
  height: 214rpx;
  background: rgba(28, 28, 30, 0.88);
  border-radius: 16rpx;
}

.loading-spinner {
  width: 56rpx;
  height: 56rpx;
  border: 5rpx solid rgba(255, 255, 255, 0.25);
  border-top-color: #ffffff;
  border-radius: 50%;
  animation: spin 0.9s linear infinite;
}

.loading-text {
  margin-top: 24rpx;
  font-size: 30rpx;
  font-weight: 600;
  color: #ffffff;
}

@keyframes spin {
  from {
    transform: rotate(0deg);
  }

  to {
    transform: rotate(360deg);
  }
}
</style>
