# composite-111.ps1 — 主舞台前后对比拼图（左 1.1.0 基线 / 右 1.1.1）
Add-Type -AssemblyName System.Drawing
$root = 'C:\Users\user\.openclaw\workspace\christmas-lottery\shots'
$pairs = @(
  @('before111\b1-draw-idle', 'c3\c3-idle',        'cmp-idle'),
  @('before111\b2-spin',      'c2\c2-spin',        'cmp-spin'),
  @('before111\b3b-name',     'c3\c3-cer-name',    'cmp-ceremony'),
  @('before111\b4-after-win', 'c3\c3-win',         'cmp-win')
)
foreach ($p in $pairs) {
  $a = [System.Drawing.Image]::FromFile("$root\$($p[0]).png")
  $b = [System.Drawing.Image]::FromFile("$root\$($p[1]).png")
  $w = $a.Width + $b.Width + 12
  $h = [Math]::Max($a.Height, $b.Height)
  $bmp = New-Object System.Drawing.Bitmap($w, $h)
  $g = [System.Drawing.Graphics]::FromImage($bmp)
  $g.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
  $g.FillRectangle([System.Drawing.Brushes]::Black, 0, 0, $w, $h)
  $g.DrawImage($a, 0, 0, $a.Width, $a.Height)
  $g.DrawImage($b, $a.Width + 12, 0, $b.Width, $b.Height)
  $g.Dispose()
  $out = "$root\compare\$($p[2]).png"
  New-Item -ItemType Directory -Force -Path "$root\compare" | Out-Null
  $bmp.Save($out, [System.Drawing.Imaging.ImageFormat]::Png)
  $bmp.Dispose(); $a.Dispose(); $b.Dispose()
  Write-Output "WROTE $out"
}
