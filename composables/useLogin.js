export const useLogin = () => {
  const googleLogin = async ({ idToken }) => {
    return await $fetch('/api/member/google-login', {
      method: 'POST',
      body: {
        idToken
      }
    })
  }

  const login = async ({ email, password }) => {
    return await $fetch('/api/member/login', {
      method: 'POST',
      body: {
        email,
        password
      }
    })
  }

  return {
    googleLogin,
    login
  }
}