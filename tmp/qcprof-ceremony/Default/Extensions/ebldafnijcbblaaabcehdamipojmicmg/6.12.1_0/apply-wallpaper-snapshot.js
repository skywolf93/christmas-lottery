// 在应用挂载前根据本地快照恢复壁纸，减少首屏白闪。
;(function () {
  const STARTUP_SNAPSHOT_READY_CLASS = 'simple-tab-startup-snapshot-ready'

  try {
    const wallpaperSnapshot = localStorage.getItem('wp_snapshot')
    if (!wallpaperSnapshot) {
      return
    }

    const snapshot = JSON.parse(wallpaperSnapshot)

    function summarizeSource(source) {
      if (typeof source !== 'string' || !source) {
        return { sourceKind: 'empty' }
      }
      if (source.startsWith('data:image/')) {
        return { sourceKind: 'data-preview', sourceLength: source.length }
      }
      try {
        const url = new URL(source, window.location.href)
        const pathSegments = url.pathname.split('/').filter(Boolean)
        return {
          sourceKind:
            url.protocol === 'http:' || url.protocol === 'https:'
              ? 'remote'
              : 'bundled',
          sourceHost: url.host,
          sourceFile: pathSegments[pathSegments.length - 1] || '',
          hasQuery: Boolean(url.search),
        }
      } catch {
        return { sourceKind: 'unknown' }
      }
    }

    function traceSnapshotApplied() {
      const flag = localStorage.getItem('newtab-render-trace')
      if (flag !== '1' && flag !== 'true') return

      const payload = {
        stage: 'snapshot-applied',
        atMs: Math.round(performance.now()),
        localPreview: snapshot.localPreview === true,
        resourceScope:
          typeof snapshot.resourceKey === 'string'
            ? snapshot.resourceKey.split(':', 1)[0]
            : 'public-or-bundled',
        ...summarizeSource(snapshot.url),
      }
      ;(window.__newtabRenderTraceEvents ||= []).push(payload)
      console.info('[newtab-render-trace]', JSON.stringify(payload))
    }

    function applySnapshotStyle(target, backgroundImage) {
      if (!target || !backgroundImage) {
        return
      }

      target.style.setProperty('--initial-wallpaper-image', backgroundImage)
      target.style.setProperty('--initial-wallpaper-size', 'cover')
      target.style.setProperty('--initial-wallpaper-repeat', 'no-repeat')
      target.style.setProperty('--initial-wallpaper-position', 'center')
      target.style.setProperty('--initial-wallpaper-attachment', 'fixed')
      target.style.backgroundImage = backgroundImage
      target.style.backgroundSize = 'cover'
      target.style.backgroundRepeat = 'no-repeat'
      target.style.backgroundPosition = 'center'
      target.style.backgroundAttachment = 'fixed'
      target.dataset.wallpaperSnapshot = 'applied'
      traceSnapshotApplied()
    }

    function applyInitialWallpaper(backgroundImage, skipBodyFade) {
      // 精选壁纸快照在 Vue 挂载前已经可见，提前标记可避免 body 与浏览器白底混合；本地预览不传入该标记。
      if (skipBodyFade) {
        document.documentElement.classList.add(STARTUP_SNAPSHOT_READY_CLASS)
      }

      function applyToSnapshotLayer() {
        applySnapshotStyle(
          document.getElementById('startup-wallpaper-layer'),
          backgroundImage
        )
      }

      if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', applyToSnapshotLayer, {
          once: true,
        })
        return
      }

      applyToSnapshotLayer()
    }

    if (snapshot.type === 'image' && snapshot.url) {
      applyInitialWallpaper(
        'url(' + JSON.stringify(snapshot.url) + ')',
        snapshot.localPreview !== true
      )
      return
    }

    if (snapshot.type === 'gradient' && snapshot.gradient) {
      applyInitialWallpaper(snapshot.gradient, false)
    }
  } catch {
    // 忽略快照读取失败，交给 Vue 挂载后的正常壁纸逻辑处理。
  }
})()
