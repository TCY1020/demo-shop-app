export default defineEventHandler(async event => {
  const config = useRuntimeConfig(event)
  const body = await readBody(event)

  return await $fetch(`${config.apiBase}/api/member/google-login`, {
    method: 'POST',
    body
  })
})
