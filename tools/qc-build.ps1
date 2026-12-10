$ErrorActionPreference = 'Stop'
$root = Split-Path $PSScriptRoot -Parent
$src = Get-Content (Join-Path $root 'renderer\index.html') -Raw -Encoding UTF8
# absolute asset paths so harness under /qc/ loads the NEW renderer code, not qc/ copies
$src = $src.Replace('href="style.css"', 'href="/style.css"')
foreach ($js in @('music.js','scene.js','reel.js','tree.js','ceremony.js','app.js')) {
  $src = $src.Replace(('src="' + $js + '"'), ('src="/' + $js + '"'))
}
$marker = '<script src="/music.js"></script>'
if (-not $src.Contains($marker)) { throw 'MARKER_NOT_FOUND' }
# CSP script-src 'self' blocks inline scripts -> inject an EXTERNAL qc script
$inject = '<script src="qc-inject.js"></script>'
$src = $src.Replace($marker, ($inject + "`n" + $marker))
Set-Content -Path (Join-Path $root 'qc\p1.html') -Value $src -Encoding UTF8
Write-Output 'HARNESS_OK'