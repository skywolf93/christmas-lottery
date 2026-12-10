// 只在 iframe 内管理图片文件、画布预览和下载，不读写主应用状态。
;(() => {
  const state = {
    category: 'size',
    file: null,
    previewUrl: null,
    previewSize: null,
    targetWidth: null,
    targetHeight: null,
    sizePreset: 'custom',
    hasCustomDimensions: false,
    quality: 78,
    format: 'original',
    radius: 0,
    lockRatio: true,
    gridCount: 3,
  }
  const $ = (id) => document.getElementById(id)
  const fileInput = $('fileInput')
  const settingsStrip = $('settingsStrip')
  let toastTimer
  let compressionEstimateTimer
  let compressionEstimateRun = 0
  let previewRenderTimer
  let previewRenderRun = 0

  const formatBytes = (bytes) =>
    bytes < 1024 * 1024
      ? `${Math.max(1, Math.round(bytes / 1024))} KB`
      : `${(bytes / (1024 * 1024)).toFixed(1)} MB`
  const formatName = (type, filename = '') =>
    ({
      'image/jpeg': 'JPG',
      'image/jpg': 'JPG',
      'image/png': 'PNG',
      'image/webp': 'WebP',
      'image/gif': 'GIF',
      'image/bmp': 'BMP',
    })[type] ||
    filename.split('.').pop()?.toUpperCase() ||
    '未知格式'
  const fitWithinBounds = (sourceWidth, sourceHeight, maxWidth, maxHeight) => {
    const scale = Math.min(maxWidth / sourceWidth, maxHeight / sourceHeight)
    return {
      width: Math.max(1, Math.round(sourceWidth * scale)),
      height: Math.max(1, Math.round(sourceHeight * scale)),
    }
  }
  const currentFile = () => state.file
  const showToast = (message) => {
    const toast = $('toast')
    toast.textContent = message
    toast.classList.add('show')
    clearTimeout(toastTimer)
    toastTimer = setTimeout(() => toast.classList.remove('show'), 2100)
  }
  const field = (label, id, value) =>
    `<label class="setting-group setting-stack dimension-field"><span class="setting-label">${label}</span><span class="field-control"><input class="setting-input" id="${id}" type="number" min="1" value="${value}"><span class="unit">px</span></span></label>`

  function updateSizePresetTrigger() {
    const labels = {
      custom: '自定义尺寸',
      '128x128': '128 × 128',
      '256x256': '256 × 256',
      '512x512': '512 × 512',
      '800x800': '800 × 800',
      '1080x1080': '1080 × 1080',
      '1200x630': '1200 × 630',
      '1920x1080': '1920 × 1080',
      '1080x1920': '1080 × 1920',
    }
    $('sizePresetLabel').textContent = labels[state.sizePreset] || '自定义尺寸'
    document.querySelectorAll('.size-preset-option').forEach((option) => {
      const selected = option.dataset.preset === state.sizePreset
      option.setAttribute('aria-pressed', String(selected))
      option.querySelector('.size-preset-check').textContent = selected
        ? '✓'
        : ''
    })
  }

  function closeSizePresetMenu() {
    $('sizePresetMenu').hidden = true
    $('sizePresetButton').setAttribute('aria-expanded', 'false')
  }

  function applySizePreset(preset) {
    state.sizePreset = preset
    if (preset === 'custom') {
      state.hasCustomDimensions = Boolean(
        state.targetWidth || state.targetHeight
      )
      state.lockRatio = true
      const file = currentFile()
      if (file && state.targetWidth && state.targetHeight) {
        const fitted = fitWithinBounds(
          file.width,
          file.height,
          state.targetWidth,
          state.targetHeight
        )
        state.targetWidth = fitted.width
        state.targetHeight = fitted.height
      }
      updateSizePresetTrigger()
      closeSizePresetMenu()
      renderSettings()
      updatePreview()
      schedulePreviewRender()
      return
    }
    const [presetWidth, presetHeight] = preset.split('x').map(Number)
    state.lockRatio = false
    state.targetWidth = presetWidth
    state.targetHeight = presetHeight
    state.hasCustomDimensions = true
    updateSizePresetTrigger()
    closeSizePresetMenu()
    renderSettings()
    updatePreview()
    schedulePreviewRender()
  }

  function updateFormatSummary() {
    const file = currentFile()
    const source = $('sourceFormat')
    const target = $('targetFormat')
    if (!source || !target) return
    source.textContent = file ? formatName(file.type, file.name) : '等待图片'
    target.textContent = file
      ? formatName(outputType(file), file.name)
      : state.format === 'original'
        ? '同原图'
        : formatName(state.format)
  }

  function scheduleCompressionEstimate() {
    clearTimeout(compressionEstimateTimer)
    const run = ++compressionEstimateRun
    const file = currentFile()
    const original = $('originalFileSize')
    const compressed = $('compressedFileSize')
    const note = $('compressionFootnote')
    if (!original || !compressed || !note) return
    if (!file) {
      original.textContent = '—'
      compressed.textContent = '—'
      note.textContent = '添加图片后显示体积对比。'
      return
    }
    original.textContent = formatBytes(file.size)
    compressed.textContent = '计算中…'
    note.textContent = '根据当前压缩质量估算。'
    compressionEstimateTimer = setTimeout(async () => {
      if (
        run !== compressionEstimateRun ||
        state.category !== 'compress' ||
        currentFile() !== file
      )
        return
      try {
        const blob = await canvasFor(
          file,
          file.width,
          file.height,
          outputType(file)
        )
        if (
          run !== compressionEstimateRun ||
          state.category !== 'compress' ||
          currentFile() !== file
        )
          return
        compressed.textContent = formatBytes(blob.size)
        const delta = file.size - blob.size
        const percent = file.size
          ? Math.round((Math.abs(delta) / file.size) * 100)
          : 0
        note.textContent =
          delta >= 0 ? `预计缩小 ${percent}%。` : `预计增大 ${percent}%。`
      } catch {
        if (run !== compressionEstimateRun) return
        compressed.textContent = '暂不可估算'
        note.textContent = '仍可下载并查看实际文件大小。'
      }
    }, 180)
  }

  function renderSettings() {
    const file = currentFile()
    $('sizePresetWrap').hidden = state.category !== 'size'
    if (state.category !== 'size') closeSizePresetMenu()
    if (state.category !== 'compress') {
      clearTimeout(compressionEstimateTimer)
      compressionEstimateRun++
    }
    if (state.category === 'size') {
      const width = state.targetWidth ?? (file ? file.width : '')
      const height = state.targetHeight ?? (file ? file.height : '')
      const presetSize =
        state.sizePreset === 'custom'
          ? ''
          : state.sizePreset.replace('x', ' × ')
      const ratioNote = state.lockRatio
        ? file
          ? presetSize
            ? `预设上限 ${presetSize}，实际输出 ${width} × ${height}。`
            : `按原图比例输出 ${width} × ${height}。`
          : presetSize
            ? `添加图片后，将在 ${presetSize} 范围内按原图比例缩放。`
            : '上传图片后，可按原图比例自动计算另一边。'
        : presetSize
          ? `按预设尺寸 ${presetSize} 输出，图片可能会变形。`
          : '关闭等比后可分别调整宽高，图片可能会变形。'
      updateSizePresetTrigger()
      settingsStrip.innerHTML = `
            <button class="ratio-toggle" id="ratioToggle" type="button" aria-pressed="${state.lockRatio}">
              <span class="ratio-copy">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m10 13 4-4M8 15l-1 1a3.5 3.5 0 0 1-5-5l3-3a3.5 3.5 0 0 1 5 0M16 9l1-1a3.5 3.5 0 0 1 5 5l-3 3a3.5 3.5 0 0 1-5 0"/></svg>
                <span>保持宽高比</span>
              </span>
              <span class="ratio-switch" aria-hidden="true"><span class="ratio-switch-thumb"></span></span>
            </button>
            <div class="dimension-controls">${field('宽度', 'widthInput', width)}<span class="dimension-separator" aria-hidden="true">×</span>${field('高度', 'heightInput', height)}</div>
            <span class="settings-note">${ratioNote}</span>`
      $('ratioToggle').addEventListener('click', () => {
        state.lockRatio = !state.lockRatio
        if (
          state.lockRatio &&
          file &&
          state.targetWidth &&
          state.targetHeight
        ) {
          const fitted = fitWithinBounds(
            file.width,
            file.height,
            state.targetWidth,
            state.targetHeight
          )
          state.targetWidth = fitted.width
          state.targetHeight = fitted.height
        }
        renderSettings()
        updatePreview()
        schedulePreviewRender()
      })
      const widthInput = $('widthInput')
      const heightInput = $('heightInput')
      const syncDimensions = (editedAxis) => {
        const currentWidth = Number(state.targetWidth) || file?.width || 1
        const currentHeight = Number(state.targetHeight) || file?.height || 1
        const aspectRatio = file
          ? file.width / file.height
          : currentWidth / currentHeight
        if (
          state.lockRatio &&
          file &&
          editedAxis === 'width' &&
          Number(widthInput.value) > 0
        )
          heightInput.value = Math.max(
            1,
            Math.round(Number(widthInput.value) / aspectRatio)
          )
        if (
          state.lockRatio &&
          file &&
          editedAxis === 'height' &&
          Number(heightInput.value) > 0
        )
          widthInput.value = Math.max(
            1,
            Math.round(Number(heightInput.value) * aspectRatio)
          )
        state.targetWidth =
          Number(widthInput.value) > 0 ? Number(widthInput.value) : null
        state.targetHeight =
          Number(heightInput.value) > 0 ? Number(heightInput.value) : null
        state.sizePreset = 'custom'
        state.hasCustomDimensions = true
        updateSizePresetTrigger()
        updatePreview()
        schedulePreviewRender()
      }
      widthInput?.addEventListener('input', () => syncDimensions('width'))
      heightInput?.addEventListener('input', () => syncDimensions('height'))
    } else if (state.category === 'compress') {
      settingsStrip.innerHTML = `<label class="setting-group setting-stack"><span class="setting-label">压缩质量</span><span class="range-control"><input class="quality-range" id="qualityRange" type="range" min="10" max="100" value="${state.quality}" aria-label="压缩质量"><span class="range-value" id="qualityValue">${state.quality}%</span></span></label><span class="settings-note">质量越低，文件越小。</span><div class="comparison-card"><div class="comparison-heading">文件大小</div><div class="comparison-values"><div class="comparison-cell"><span>原文件</span><strong id="originalFileSize">—</strong></div><span class="comparison-arrow" aria-hidden="true">→</span><div class="comparison-cell output"><span>压缩后</span><strong id="compressedFileSize">—</strong></div></div><div class="comparison-footnote" id="compressionFootnote">添加图片后显示体积对比。</div></div>`
      $('qualityRange').addEventListener('input', (event) => {
        state.quality = Number(event.target.value)
        $('qualityValue').textContent = `${state.quality}%`
        scheduleCompressionEstimate()
        schedulePreviewRender()
      })
      scheduleCompressionEstimate()
    } else if (state.category === 'format') {
      settingsStrip.innerHTML = `<label class="setting-group setting-stack"><span class="setting-label">输出格式</span><select class="setting-select" id="formatSelect"><option value="original" ${state.format === 'original' ? 'selected' : ''}>保持原格式</option><option value="image/jpeg" ${state.format === 'image/jpeg' ? 'selected' : ''}>JPG</option><option value="image/png" ${state.format === 'image/png' ? 'selected' : ''}>PNG</option><option value="image/webp" ${state.format === 'image/webp' ? 'selected' : ''}>WebP</option></select></label><div class="format-flow"><div class="format-node"><span class="format-node-label">原格式</span><strong class="format-node-value" id="sourceFormat">—</strong></div><svg class="format-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 12h15M13 6l6 6-6 6"/></svg><div class="format-node output"><span class="format-node-label">转换后</span><strong class="format-node-value" id="targetFormat">—</strong></div></div><span class="settings-note">转换在本地完成，原图不会上传。</span>`
      $('formatSelect').addEventListener('change', (event) => {
        state.format = event.target.value
        updateFormatSummary()
        schedulePreviewRender()
      })
      updateFormatSummary()
    } else if (state.category === 'rounded') {
      const radiusPresets = [
        { value: 0, label: '方块' },
        { value: 4, label: '微圆角' },
        { value: 12, label: '圆角' },
        { value: 40, label: '苹果圆角' },
        { value: 60, label: '半圆角' },
        { value: 100, label: '胶囊' },
      ]
      settingsStrip.innerHTML = `<label class="setting-group setting-stack"><span class="setting-label">圆角比例</span><span class="range-control"><input class="quality-range" id="radiusRange" type="range" min="0" max="100" value="${state.radius}" aria-label="圆角比例"><span class="range-value" id="radiusValue">${state.radius}%</span></span></label><div class="radius-preset-section"><span class="setting-label">常用样式</span><div class="radius-presets" role="group" aria-label="常用圆角样式">${radiusPresets.map((preset) => `<button class="radius-preset" type="button" data-radius="${preset.value}" aria-pressed="${state.radius === preset.value}"><span class="radius-swatch" style="border-radius:${preset.value / 2}%" aria-hidden="true"></span><span>${preset.label}</span></button>`).join('')}</div></div><span class="settings-note">最大 100%，导出 JPG 时圆角外区域为白色。</span>`
      $('radiusRange').addEventListener('input', (event) => {
        state.radius = Number(event.target.value)
        $('radiusValue').textContent = `${state.radius}%`
        settingsStrip
          .querySelectorAll('.radius-preset')
          .forEach((button) =>
            button.setAttribute(
              'aria-pressed',
              String(Number(button.dataset.radius) === state.radius)
            )
          )
        updatePreview()
        schedulePreviewRender()
      })
      settingsStrip.querySelectorAll('.radius-preset').forEach((button) =>
        button.addEventListener('click', () => {
          state.radius = Number(button.dataset.radius)
          $('radiusRange').value = state.radius
          $('radiusValue').textContent = `${state.radius}%`
          settingsStrip
            .querySelectorAll('.radius-preset')
            .forEach((option) =>
              option.setAttribute('aria-pressed', String(option === button))
            )
          updatePreview()
          schedulePreviewRender()
        })
      )
    } else {
      settingsStrip.innerHTML = `<label class="setting-group setting-stack"><span class="setting-label">切分为</span><select class="setting-select" id="gridCount"><option value="3" ${state.gridCount === 3 ? 'selected' : ''}>3 × 3 九宫格</option><option value="4" ${state.gridCount === 4 ? 'selected' : ''}>4 × 4</option></select></label><span class="primary-small">${state.gridCount * state.gridCount} 张</span><span class="settings-note">下载时自动保存为独立图片</span>`
      $('gridCount').addEventListener('change', (event) => {
        state.gridCount = Number(event.target.value)
        renderSettings()
      })
    }
  }

  function updateFileControls() {
    const file = currentFile()
    $('downloadButton').disabled = !file
    $('cancelButton').disabled = !file
    $('previewTools').hidden = !file
    $('downloadButton').querySelector('span').textContent = '保存图片'
  }

  function updatePreview() {
    const file = currentFile()
    const empty = $('canvasEmpty')
    const wrap = $('canvasImageWrap')
    const image = $('previewImage')
    const meta = $('canvasMeta')
    empty.hidden = Boolean(file)
    wrap.hidden = !file
    meta.hidden = !file
    if (!file) return
    image.src = state.previewUrl || file.url
    image.style.borderRadius =
      state.category === 'rounded' ? `${state.radius / 2}%` : '0px'
    const targetWidth =
      state.category === 'size'
        ? Number($('widthInput')?.value) || file.width
        : file.width
    const targetHeight =
      state.category === 'size'
        ? Number($('heightInput')?.value) || file.height
        : file.height
    meta.textContent = `${targetWidth} × ${targetHeight} px · ${formatBytes(state.previewSize ?? file.size)}`
  }

  function restoreOriginalImage() {
    const file = currentFile()
    if (!file) return
    clearTimeout(previewRenderTimer)
    previewRenderRun++
    if (state.previewUrl) URL.revokeObjectURL(state.previewUrl)
    state.previewUrl = null
    state.previewSize = file.size
    state.category = 'size'
    state.targetWidth = file.width
    state.targetHeight = file.height
    state.sizePreset = 'custom'
    state.hasCustomDimensions = false
    state.quality = 78
    state.format = 'original'
    state.radius = 0
    state.gridCount = 3
    state.lockRatio = true
    render()
    showToast('已还原原图')
  }

  function schedulePreviewRender() {
    clearTimeout(previewRenderTimer)
    const run = ++previewRenderRun
    const file = currentFile()
    if (!file) {
      if (state.previewUrl) URL.revokeObjectURL(state.previewUrl)
      state.previewUrl = null
      state.previewSize = null
      return
    }
    const width =
      state.category === 'size'
        ? Math.max(1, Number(state.targetWidth) || file.width)
        : file.width
    const height =
      state.category === 'size'
        ? Math.max(1, Number(state.targetHeight) || file.height)
        : file.height
    const isOriginal =
      (state.category === 'size' &&
        width === file.width &&
        height === file.height) ||
      (state.category === 'format' && state.format === 'original') ||
      (state.category === 'rounded' && state.radius === 0)
    if (state.category === 'grid' || isOriginal) {
      if (state.previewUrl) URL.revokeObjectURL(state.previewUrl)
      state.previewUrl = null
      state.previewSize = file.size
      updatePreview()
      return
    }
    const type = outputType(file)
    previewRenderTimer = setTimeout(async () => {
      try {
        const blob = await canvasFor(file, width, height, type)
        if (run !== previewRenderRun || currentFile() !== file) return
        if (state.previewUrl) URL.revokeObjectURL(state.previewUrl)
        state.previewUrl = URL.createObjectURL(blob)
        state.previewSize = blob.size
        const image = $('previewImage')
        image.src = state.previewUrl
        image.style.borderRadius =
          state.category === 'rounded' ? `${state.radius}%` : '0px'
        $('canvasMeta').textContent =
          `${width} × ${height} px · ${formatBytes(blob.size)}`
      } catch {
        if (run !== previewRenderRun || currentFile() !== file) return
        if (state.previewUrl) URL.revokeObjectURL(state.previewUrl)
        state.previewUrl = null
        state.previewSize = file.size
        updatePreview()
      }
    }, 100)
  }

  function render() {
    const activeTab = document.querySelector(
      `.category-tab[data-category="${state.category}"]`
    )
    document
      .querySelectorAll('.category-tab')
      .forEach((tab) =>
        tab.setAttribute('aria-selected', String(tab === activeTab))
      )
    $('settingsHeadingTitle').textContent =
      activeTab.querySelector('span').textContent
    $('settingsHeadingIcon').replaceChildren(
      activeTab.querySelector('svg').cloneNode(true)
    )
    renderSettings()
    updateFileControls()
    updatePreview()
    schedulePreviewRender()
  }

  function addFiles(fileList) {
    const valid = [...fileList].filter((file) => file.type.startsWith('image/'))
    if (!valid.length) {
      showToast('请选择图片文件')
      return
    }
    if (valid.length > 1) {
      fileInput.value = ''
      showToast('一次添加一张图片')
      return
    }
    const file = valid[0]
    const url = URL.createObjectURL(file)
    const image = new Image()
    image.onload = () => {
      if (state.file) URL.revokeObjectURL(state.file.url)
      clearTimeout(previewRenderTimer)
      previewRenderRun++
      if (state.previewUrl) URL.revokeObjectURL(state.previewUrl)
      state.previewUrl = null
      state.previewSize = null
      const configuredWidth = state.hasCustomDimensions
        ? Number(state.targetWidth) || null
        : null
      const configuredHeight = state.hasCustomDimensions
        ? Number(state.targetHeight) || null
        : null
      let targetWidth = configuredWidth || image.naturalWidth
      let targetHeight = configuredHeight || image.naturalHeight
      if (
        state.hasCustomDimensions &&
        state.lockRatio &&
        configuredWidth &&
        configuredHeight
      ) {
        const fitted = fitWithinBounds(
          image.naturalWidth,
          image.naturalHeight,
          configuredWidth,
          configuredHeight
        )
        targetWidth = fitted.width
        targetHeight = fitted.height
      } else if (
        state.hasCustomDimensions &&
        state.lockRatio &&
        configuredWidth
      ) {
        targetHeight = Math.max(
          1,
          Math.round(
            (configuredWidth * image.naturalHeight) / image.naturalWidth
          )
        )
      } else if (
        state.hasCustomDimensions &&
        state.lockRatio &&
        configuredHeight
      ) {
        targetWidth = Math.max(
          1,
          Math.round(
            (configuredHeight * image.naturalWidth) / image.naturalHeight
          )
        )
      }
      state.file = {
        file,
        url,
        name: file.name,
        size: file.size,
        type: file.type || 'image/png',
        width: image.naturalWidth,
        height: image.naturalHeight,
      }
      state.targetWidth = targetWidth
      state.targetHeight = targetHeight
      if (!state.hasCustomDimensions) state.sizePreset = 'custom'
      render()
      showToast('图片已添加')
    }
    image.onerror = () => {
      URL.revokeObjectURL(url)
      showToast('图片无法读取，请重新选择')
    }
    image.src = url
    fileInput.value = ''
  }

  function clearCurrentImage(message) {
    if (!state.file) return
    URL.revokeObjectURL(state.file.url)
    clearTimeout(previewRenderTimer)
    previewRenderRun++
    if (state.previewUrl) URL.revokeObjectURL(state.previewUrl)
    state.previewUrl = null
    state.previewSize = null
    state.file = null
    state.targetWidth = null
    state.targetHeight = null
    state.sizePreset = 'custom'
    state.hasCustomDimensions = false
    render()
    showToast(message)
  }

  function outputType(file) {
    if (state.category === 'format' && state.format !== 'original')
      return state.format
    if (state.category === 'compress')
      return file.type === 'image/png' ? 'image/webp' : file.type
    return file.type === 'image/gif' || file.type === 'image/bmp'
      ? 'image/png'
      : file.type
  }
  function saveBlob(blob, filename) {
    const link = document.createElement('a')
    const url = URL.createObjectURL(blob)
    link.href = url
    link.download = filename
    document.body.appendChild(link)
    link.click()
    link.remove()
    setTimeout(() => URL.revokeObjectURL(url), 1000)
  }
  function extensionFor(type) {
    return type === 'image/jpeg'
      ? 'jpg'
      : type === 'image/webp'
        ? 'webp'
        : 'png'
  }
  function canvasFor(file, width, height, type) {
    return new Promise((resolve, reject) => {
      const image = new Image()
      image.onload = () => {
        const canvas = document.createElement('canvas')
        canvas.width = width
        canvas.height = height
        const ctx = canvas.getContext('2d')
        if (type === 'image/jpeg') {
          ctx.fillStyle = '#fff'
          ctx.fillRect(0, 0, width, height)
        }
        if (state.category === 'rounded' && state.radius > 0) {
          const percentage = state.radius / 200
          let radiusX = width * percentage
          let radiusY = height * percentage
          const scale = Math.min(
            1,
            width / (radiusX * 2),
            height / (radiusY * 2)
          )
          radiusX *= scale
          radiusY *= scale
          const corner = { x: radiusX, y: radiusY }
          ctx.beginPath()
          ctx.roundRect(0, 0, width, height, [corner, corner, corner, corner])
          ctx.clip()
        }
        ctx.drawImage(image, 0, 0, width, height)
        canvas.toBlob(
          (blob) => (blob ? resolve(blob) : reject(new Error('无法生成图片'))),
          type,
          state.quality / 100
        )
      }
      image.onerror = reject
      image.src = file.url
    })
  }
  async function downloadCurrent() {
    const file = currentFile()
    if (!file) return
    const button = $('downloadButton')
    button.disabled = true
    try {
      if (state.category === 'grid') {
        const gridSize = state.gridCount
        const type = outputType(file)
        const extension = extensionFor(type)
        const image = new Image()
        image.src = file.url
        await image.decode()
        const partWidth = Math.ceil(image.naturalWidth / gridSize)
        const partHeight = Math.ceil(image.naturalHeight / gridSize)
        for (let row = 0; row < gridSize; row++)
          for (let column = 0; column < gridSize; column++) {
            const sourceX = column * partWidth
            const sourceY = row * partHeight
            const sliceWidth = Math.min(partWidth, image.naturalWidth - sourceX)
            const sliceHeight = Math.min(
              partHeight,
              image.naturalHeight - sourceY
            )
            const canvas = document.createElement('canvas')
            canvas.width = sliceWidth
            canvas.height = sliceHeight
            const ctx = canvas.getContext('2d')
            ctx.drawImage(
              image,
              sourceX,
              sourceY,
              sliceWidth,
              sliceHeight,
              0,
              0,
              sliceWidth,
              sliceHeight
            )
            const blob = await new Promise((resolve) =>
              canvas.toBlob(resolve, type, state.quality / 100)
            )
            if (blob)
              saveBlob(
                blob,
                `${file.name.replace(/\.[^.]+$/, '')}_${row + 1}-${column + 1}.${extension}`
              )
          }
        showToast(`已导出 ${gridSize * gridSize} 张切片`)
      } else {
        const targetWidth = Math.max(
          1,
          Number($('widthInput')?.value) || file.width
        )
        const targetHeight = Math.max(
          1,
          Number($('heightInput')?.value) || file.height
        )
        const type = outputType(file)
        const blob = await canvasFor(file, targetWidth, targetHeight, type)
        const filename = `${file.name.replace(/\.[^.]+$/, '')}.${extensionFor(type)}`
        saveBlob(blob, filename)
        showToast('图片已下载')
      }
    } catch (error) {
      console.error(error)
      showToast('处理失败，请换一张图片重试')
    } finally {
      button.disabled = !currentFile()
    }
  }

  document.querySelectorAll('.category-tab').forEach((tab) =>
    tab.addEventListener('click', () => {
      state.category = tab.dataset.category
      render()
    })
  )
  $('sizePresetButton').addEventListener('click', (event) => {
    event.stopPropagation()
    const menu = $('sizePresetMenu')
    const open = menu.hidden
    menu.hidden = !open
    $('sizePresetButton').setAttribute('aria-expanded', String(open))
  })
  $('sizePresetMenu').addEventListener('click', (event) => {
    const option = event.target.closest('.size-preset-option')
    if (option) applySizePreset(option.dataset.preset)
  })
  document.addEventListener('click', (event) => {
    if (!event.target.closest('.header-preset-wrap')) closeSizePresetMenu()
  })
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') closeSizePresetMenu()
  })
  $('canvasEmpty').addEventListener('click', () => fileInput.click())
  fileInput.addEventListener('change', (event) => addFiles(event.target.files))
  $('downloadButton').addEventListener('click', downloadCurrent)
  $('removeImageButton').addEventListener('click', () =>
    clearCurrentImage('图片已删除')
  )
  $('restoreImageButton').addEventListener('click', restoreOriginalImage)
  $('cancelButton').addEventListener('click', () =>
    clearCurrentImage('已取消处理')
  )
  const dropTarget = $('dropTarget')
  ;['dragenter', 'dragover'].forEach((name) =>
    dropTarget.addEventListener(name, (event) => {
      event.preventDefault()
      dropTarget.classList.add('drag-active')
    })
  )
  ;['dragleave', 'drop'].forEach((name) =>
    dropTarget.addEventListener(name, (event) => {
      event.preventDefault()
      dropTarget.classList.remove('drag-active')
    })
  )
  dropTarget.addEventListener('drop', (event) =>
    addFiles(event.dataTransfer.files)
  )
  document.addEventListener('paste', (event) => {
    const files = [...(event.clipboardData?.items || [])]
      .filter((item) => item.type.startsWith('image/'))
      .map((item) => item.getAsFile())
      .filter(Boolean)
    if (files.length) addFiles(files)
  })
  render()
})()
