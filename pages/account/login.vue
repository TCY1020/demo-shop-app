<template>
  <div class="login-container">
    <div class="login-form flex">
      <div ref="googleButtonRef" ></div>
    </div>
  </div>
</template>
<script setup>
const config = useRuntimeConfig()
const { googleLogin} = useLogin()
const googleButtonRef = ref(null)
let initTimer = null

useHead({
  script: [
    {
      src: 'https://accounts.google.com/gsi/client',
      async: true,
      defer: true
    }
  ]
})

const handleGoogleCredential = async response => {
  if (response && response.credential) {
    console.log('token_id:', response.credential)
    const res = await googleLogin({ idToken: response.credential })
    console.log('res=', res)
  }
}

onMounted(() => {
  console.log('origin=', location.origin)
  console.log(config.public.googleClientId)
  if (!config.public.googleClientId) {
    console.warn('NUXT_PUBLIC_GOOGLE_CLIENT_ID is missing')
  } else {
    initTimer = setInterval(() => {
      if (window.google && googleButtonRef.value) {
        clearInterval(initTimer)
        window.google.accounts.id.initialize({
          client_id: config.public.googleClientId,
          callback: handleGoogleCredential
        })
        window.google.accounts.id.renderButton(googleButtonRef.value, {
          type: 'standard',
          theme: 'outline',
          size: 'large',
          text: 'signin_with'
        })
      }
    }, 100)
  }
})

onBeforeUnmount(() => {
  if (initTimer) {
    clearInterval(initTimer)
  }
})
</script>
<style scoped>
.login-container {
  width: 100%;
  height: 100px;
  display: flex;
  justify-content: center;
  align-items: center;
}
</style>