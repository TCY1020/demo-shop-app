<template>
  <div>
    <div class="navbar flex ">
      <div class="navbar-title grow-23 mr-[3vw]">

      </div>
      <div class="flex items-center grow-1 navbar-title">
        <div class="user-icon mr-[1vw] " role="img" aria-label="logo"></div>
        <div class="items-center text-xl" style="color: #AEC9D0;">SING IN</div>
      </div>
    </div>
  </div>
</template>
<style>
html, body {
  background-color:#B2C0C0;
  margin: 0;
  padding: 0;
  
}
.navbar {
  margin: 2vh 2vw;
}
.navbar-title {
  background-color: #003837;
  border-radius: 35px;
  height: 8vh;
  width: ㄅㄢ;
  box-shadow:10px 10px 24px rgba(0,0,0,0.5)
}
.user-icon {
  width: 2rem;
  height: 2rem;
  background-color: #B6BEC9;
  -webkit-mask: url('assets/images/icon/user.png') center / contain no-repeat;
  mask: url('assets/images/icon/user.png') center / contain no-repeat;
}
</style>