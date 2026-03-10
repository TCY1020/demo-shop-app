<template>
  <div class="navbar flex gap-4">
    <div class="navbar-title flex-9 flex justify-around items-center">
      <div class="text-xl navbar-text">HOME</div>
      <div class="text-xl navbar-text">PRODUCT</div>
      <div class="text-xl navbar-text">ABOUT US</div>
      <div class="text-xl navbar-text">CONTACT US</div>
    </div>
    <div class="flex flex-1 justify-evenly items-center navbar-title">
      <div class="search-icon" role="img" aria-label="search"></div>
      <div class="shopping-car-icon" role="img" aria-label="shopping-cart"></div>
      <div class="user-icon" role="img" aria-label="user" @click="goToAccountPage"></div>
    </div>
  </div>
</template>
<script setup>
  const goToAccountPage = async () =>{
    await navigateTo('/account/login')
  }
</script>

<style scoped>
.navbar {
  margin: 2vh 2vw;
}

.navbar-text {
  color: #aec9d0;
  font-family: 'arial';
  font-size: 1.2rem;
}

.navbar-title {
  background-color: #003837;
  border-radius: 35px;
  height: 8vh;
  box-shadow: 10px 10px 24px rgba(0,0,0,0.5);
}

.user-icon {
  width: 2rem;
  height: 2rem;
  background-color: #b6bec9;
  -webkit-mask: url('~/assets/images/icon/user.svg') center / contain no-repeat;
  mask: url('~/assets/images/icon/user.svg') center / contain no-repeat;
  cursor: pointer;
}

.search-icon {
  width: 2rem;
  height: 2rem;
  background-color: #b6bec9;
  -webkit-mask: url('~/assets/images/icon/search.svg') center / contain no-repeat;
  mask: url('~/assets/images/icon/search.svg') center / contain no-repeat;
}

.shopping-car-icon {
  width: 2rem;
  height: 2rem;
  background-color: #b6bec9;
  -webkit-mask: url('~/assets/images/icon/shopping_car.svg') center / contain no-repeat;
  mask: url('~/assets/images/icon/shopping_car.svg') center / contain no-repeat;
}
</style>
