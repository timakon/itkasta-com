document.querySelectorAll('.mobile-nav a').forEach((link) => {
  link.addEventListener('click', () => {
    link.closest('details')?.removeAttribute('open')
  })
})

document.querySelectorAll('[data-lead-form]').forEach((form) => {
  const button = form.querySelector('[data-submit-button]')
  const label = form.querySelector('[data-submit-label]')
  const status = form.querySelector('[data-form-status]')

  if (!(form instanceof HTMLFormElement) || !(button instanceof HTMLButtonElement) || !label || !status) return

  const setState = (state, message = '') => {
    button.disabled = state === 'loading'
    button.setAttribute('aria-busy', String(state === 'loading'))
    label.textContent = button.dataset[`${state}Label`] || button.dataset.idleLabel
    status.dataset.state = state
    status.textContent = message
  }

  form.addEventListener('submit', async (event) => {
    event.preventDefault()
    if (button.disabled) return

    setState('loading')

    try {
      const response = await fetch(form.action, {
        method: 'POST',
        body: new FormData(form),
        headers: { Accept: 'application/json' },
      })

      if (!response.ok) {
        setState('error', response.status === 429 ? form.dataset.rateLimitMessage : form.dataset.errorMessage)
        return
      }

      form.reset()
      setState('success', form.dataset.successMessage)
    } catch {
      setState('error', form.dataset.errorMessage)
    }
  })

  form.addEventListener('input', () => {
    if (status.dataset.state === 'success' || status.dataset.state === 'error') setState('idle')
  })
})
