<template>
  <div>
    <div class="navbar flex gap-4">
      <div class="navbar-title flex-9 flex justify-around items-center">
        <div class="text-xl navbar-text" >HOME</div>
        <div class="text-xl navbar-text" >PRODUCT</div>
        <div class="text-xl navbar-text" >ABOUT US</div>
        <div class="text-xl navbar-text" >CONTACT US</div>
      </div>
      <div class="flex flex-1 justify-evenly items-center navbar-title">
        <div class="search-icon" role="img" aria-label="logo"></div>
        <div class="shopping-car-icon" role="img" aria-label="logo"></div>
        <div class="user-icon" role="img" aria-label="logo"></div>
      </div>
    </div>

    <section
      class="carousel-wrapper"
      @mouseenter="pauseAutoplay"
      @mouseleave="startAutoplay"
    >
      <button class="carousel-arrow left" @click="goPrev" aria-label="上一張">
        ‹
      </button>

      <div class="carousel-track">
        <article
          v-for="(slide, index) in slideList"
          :key="slide.id"
          class="carousel-slide"
          :class="{ active: index === currentIndex }"
          :style="{ backgroundImage: `url(${slide.imageUrl})` }"
        >
          <div class="carousel-overlay">
            <h2 class="carousel-title">{{ slide.title }}</h2>
            <p class="carousel-subtitle">{{ slide.subtitle }}</p>
          </div>
        </article>
      </div>

      <button class="carousel-arrow right" @click="goNext" aria-label="下一張">
        ›
      </button>

      <div class="carousel-dot-list">
        <button
          v-for="(slide, index) in slideList"
          :key="`dot-${slide.id}`"
          class="carousel-dot"
          :class="{ active: index === currentIndex }"
          @click="setSlide(index)"
          :aria-label="`切換到第 ${index + 1} 張`"
        ></button>
      </div>
    </section>
  </div>
</template>
<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'

const keyboardImage1 = new URL('./assets/images/product/keyboard_1.jpg', import.meta.url).href
const keyboardImage2 = new URL('./assets/images/product/keyboard_2.jpg', import.meta.url).href
const keyboardImage3 = new URL('./assets/images/product/keyboard_3.jpg', import.meta.url).href

const slideList = [
  {
    id: 1,
    title: 'SPRING NEW ARRIVAL',
    subtitle: '探索本季精選新品，打造你的日常風格',
    imageUrl: keyboardImage1
  },
  {
    id: 2,
    title: 'HOT DEALS',
    subtitle: '限時優惠全面開跑，錯過再等一季',
    imageUrl: keyboardImage2
  },
  {
    id: 3,
    title: 'MEMBER SPECIAL',
    subtitle: '會員專屬折扣與免運福利立即解鎖',
    imageUrl: keyboardImage3
  },
]

const currentIndex = ref(0)
const autoplayTimer = ref(null)
const autoplayInterval = 3000

function setSlide(targetIndex) {
  currentIndex.value = targetIndex
}

function goPrev() {
  const previousIndex = currentIndex.value - 1
  if (previousIndex < 0) {
    currentIndex.value = slideList.length - 1
  } else {
    currentIndex.value = previousIndex
  }
}

function goNext() {
  const nextIndex = currentIndex.value + 1
  if (nextIndex >= slideList.length) {
    currentIndex.value = 0
  } else {
    currentIndex.value = nextIndex
  }
}

function pauseAutoplay() {
  if (autoplayTimer.value) {
    clearInterval(autoplayTimer.value)
    autoplayTimer.value = null
  }
}

function startAutoplay() {
  pauseAutoplay()
  autoplayTimer.value = setInterval(() => {
    goNext()
  }, autoplayInterval)
}

onMounted(() => {
  startAutoplay()
})

onBeforeUnmount(() => {
  pauseAutoplay()
})
</script>
<style>
html, body {
  background-color:#B2C0C0;
  margin: 0;
  padding: 0;
  
}
.navbar {
  margin: 2vh 2vw;
}
.navbar-text {
  color: #AEC9D0;
  font-family: 'arial';
  font-size: 1.2rem;
}
.navbar-title {
  background-color: #003837;
  border-radius: 35px;
  height: 8vh;
  box-shadow:10px 10px 24px rgba(0,0,0,0.5)
}
.user-icon {
  width: 2rem;
  height: 2rem;
  background-color: #B6BEC9;
  -webkit-mask: url('assets/images/icon/user.svg') center / contain no-repeat;
  mask: url('assets/images/icon/user.svg') center / contain no-repeat;
}
.search-icon {
  width: 2rem;
  height: 2rem;
  background-color: #B6BEC9;
  -webkit-mask: url('assets/images/icon/search.svg') center / contain no-repeat;
  mask: url('assets/images/icon/search.svg') center / contain no-repeat;
}
.shopping-car-icon {
  width: 2rem;
  height: 2rem;
  background-color: #B6BEC9;
  -webkit-mask: url('assets/images/icon/shopping_car.svg') center / contain no-repeat;
  mask: url('assets/images/icon/shopping_car.svg') center / contain no-repeat;
}
.carousel-wrapper {
  position: relative;
  margin: 4vh 2vw 0;
  height: 52vh;
  border-radius: 28px;
  overflow: hidden;
  box-shadow: 10px 10px 24px rgba(0,0,0,0.35);
}

.carousel-track {
  width: 100%;
  height: 100%;
  position: relative;
}

.carousel-slide {
  position: absolute;
  inset: 0;
  opacity: 0;
  transition: opacity 300ms ease-in-out;
  background-size: cover;
  background-position: center;
}

.carousel-slide.active {
  opacity: 1;
}

.carousel-overlay {
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  justify-content: center;
  padding: 0 6vw;
  color: #fff;
  background: linear-gradient(to right, rgba(0,0,0,0.35), rgba(0,0,0,0));
}

.carousel-title {
  margin: 0;
  font-size: clamp(1.8rem, 4vw, 3rem);
  letter-spacing: 1px;
}

.carousel-subtitle {
  margin-top: 1.2rem;
  font-size: clamp(1rem, 1.5vw, 1.2rem);
}

.carousel-arrow {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  width: 2.6rem;
  height: 2.6rem;
  border: none;
  border-radius: 50%;
  background-color: rgba(255,255,255,0.8);
  color: #003837;
  font-size: 2rem;
  line-height: 1;
  cursor: pointer;
  z-index: 2;
}

.carousel-arrow.left {
  left: 1rem;
}

.carousel-arrow.right {
  right: 1rem;
}

.carousel-dot-list {
  position: absolute;
  bottom: 1rem;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  gap: 0.5rem;
  z-index: 2;
}

.carousel-dot {
  width: 0.7rem;
  height: 0.7rem;
  border: none;
  border-radius: 50%;
  cursor: pointer;
  background-color: rgba(255,255,255,0.45);
}

.carousel-dot.active {
  background-color: #ffffff;
}
</style>