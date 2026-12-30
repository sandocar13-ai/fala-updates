(() => {
  const status = document.getElementById('fala-version')
  function show(message) {
    status.textContent = 'FALA 3.0.0 · ' + message
  }
  if (!navigator.serviceWorker || !window.isSecureContext) {
    show('Actualizaciones sin conexión no disponibles')
    return
  }
  navigator.serviceWorker.register('./sw.js', {updateViaCache:'none'}).then(reg => {
    function render() {
      status.classList.toggle('updateReady',Boolean(reg.waiting && reg.active))
      if (reg.waiting && reg.active) {
        show('Actualización lista. Termina tu sesión, cierra todas las pestañas y ventanas de FALA y vuelve a abrirla. No borres tus datos.')
      } else if (reg.installing) show('Descargando versión…')
      else show(navigator.onLine ? 'Aplicación actualizada' : 'Sin conexión')
    }
    function observe() {
      const worker = reg.installing
      worker?.addEventListener('statechange', () => {
        if (worker.state === 'redundant' && !reg.waiting) show('Descarga incompleta. Se reintentará.')
        else render()
      })
      render()
    }
    async function check() {
      if (document.hidden || reg.installing) return
      if (!navigator.onLine || reg.waiting) return render()
      try { await reg.update(); render() }
      catch { show('No se pudo comprobar la versión') }
    }
    reg.addEventListener('updatefound', observe)
    observe()
    document.addEventListener('visibilitychange', check)
    window.addEventListener('online', check)
    window.addEventListener('offline', render)
    setInterval(check, 15 * 60 * 1000)
  }).catch(() => show('Actualización no disponible'))
})()
