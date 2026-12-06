
Add-Type -AssemblyName System.Drawing
$W = 1200; $H = 630
$bmp = New-Object System.Drawing.Bitmap($W, $H)
$g = [System.Drawing.Graphics]::FromImage($bmp)
$g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::AntiAlias
$g.TextRenderingHint = [System.Drawing.Text.TextRenderingHint]::AntiAlias

$bg = [System.Drawing.Color]::FromArgb(10, 9, 16)
$g.Clear($bg)


$gold  = [System.Drawing.Color]::FromArgb(201, 162, 77)
$goldS = [System.Drawing.Color]::FromArgb(216, 189, 126)
$ivory = [System.Drawing.Color]::FromArgb(240, 231, 211)
$dim   = [System.Drawing.Color]::FromArgb(164, 156, 142)
$dimmer= [System.Drawing.Color]::FromArgb(111, 104, 93)

$pen1 = New-Object System.Drawing.Pen([System.Drawing.Color]::FromArgb(80, 201, 162, 77), 2)
$g.DrawRectangle($pen1, 44, 44, $W - 88, $H - 88)
$pen2 = New-Object System.Drawing.Pen([System.Drawing.Color]::FromArgb(26, 201, 162, 77), 1)
$g.DrawRectangle($pen2, 58, 58, $W - 116, $H - 116)

function Draw-Tracked($gr, $text, $font, $brush, $cx, $y, $track) {
  $chars = $text.ToCharArray()
  $total = 0
  foreach ($ch in $chars) { $total += $gr.MeasureString([string]$ch, $font).Width + $track }
  $total -= $track
  $x = $cx - $total / 2
  foreach ($ch in $chars) {
    $gr.DrawString([string]$ch, $font, $brush, $x, $y)
    $x += $gr.MeasureString([string]$ch, $font).Width + $track
  }
}

$fBrand = New-Object System.Drawing.Font("SimSun", 21)
$fTitle = New-Object System.Drawing.Font("SimSun", 54)
$fEn    = New-Object System.Drawing.Font("Georgia", 15)
$fSub   = New-Object System.Drawing.Font("SimSun", 14)

$bGold  = New-Object System.Drawing.SolidBrush($gold)
$bGoldS = New-Object System.Drawing.SolidBrush($goldS)
$bIvory = New-Object System.Drawing.SolidBrush($ivory)
$bDim   = New-Object System.Drawing.SolidBrush($dim)
$bDim2  = New-Object System.Drawing.SolidBrush($dimmer)

Draw-Tracked $g "月 山" $fBrand $bGold 600 148 9

Draw-Tracked $g "遗响" $fTitle $bIvory 600 198 34

$penLine = New-Object System.Drawing.Pen([System.Drawing.Color]::FromArgb(90, 201, 162, 77), 1)
$g.DrawLine($penLine, 540, 306, 660, 306)

Draw-Tracked $g "LINGERING ECHO" $fEn $bDim 600 330 5

Draw-Tracked $g "伟特塔罗 78 张 · 六十四卦 64 卦 · 三本答案之书" $fSub $bDim2 600 486 2

$g.Dispose()
$bmp.Save("$PSScriptRoot\og.png", [System.Drawing.Imaging.ImageFormat]::Png)
$bmp.Dispose()
Write-Output "saved"
