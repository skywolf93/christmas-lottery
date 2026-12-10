$ErrorActionPreference = 'Stop'
Add-Type -MemberDefinition '[DllImport("user32.dll")] public static extern bool SetForegroundWindow(IntPtr h); [DllImport("user32.dll")] public static extern bool ShowWindow(IntPtr h, int cmd);' -Name U3 -Namespace W3
$p = Get-Process ChristmasLottery -ErrorAction Stop | Where-Object { $_.MainWindowHandle -ne 0 } | Select-Object -First 1
$ok = [W3.U3]::SetForegroundWindow($p.MainWindowHandle)
if (-not $ok) { [W3.U3]::ShowWindow($p.MainWindowHandle, 6) | Out-Null; [W3.U3]::ShowWindow($p.MainWindowHandle, 9) | Out-Null; $ok = [W3.U3]::SetForegroundWindow($p.MainWindowHandle) }
"FG_OK=$ok $($p.MainWindowHandle)"