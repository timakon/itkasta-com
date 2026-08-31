document.querySelectorAll('.mobile-nav a').forEach((link) => {
  link.addEventListener('click', () => {
    link.closest('details')?.removeAttribute('open')
  })
})
