Add-Type -AssemblyName System.Drawing
$root = "D:\WorkBuddy\2026-12-01-17-33-46\tarot"
$srcPath = "D:/14367/Documents/xwechat_files/wxid_dy8904rk21i822_ccaa/temp/RWTemp/2026-12/2c1475121c40a1c77fd3d638678f2fdd.png"

Copy-Item $srcPath (Join-Path $root "img\mark.png") -Force

$src = [System.Drawing.Image]::FromFile($srcPath)

function Resize-Square($img, $size, $round) {
  $bmp = New-Object System.Drawing.Bitmap($size, $size, [System.Drawing.Imaging.PixelFormat]::Format32bppArgb)
  $g = [System.Drawing.Graphics]::FromImage($bmp)
  $g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::AntiAlias
  $g.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
  $g.PixelOffsetMode = [System.Drawing.Drawing2D.PixelOffsetMode]::HighQuality
  $g.Clear([System.Drawing.Color]::Transparent)
  if ($round) {
    $path = New-Object System.Drawing.Drawing2D.GraphicsPath
    $path.AddEllipse(0, 0, $size, $size)
    $g.SetClip($path)
  }
  $dest = New-Object System.Drawing.Rectangle(0, 0, $size, $size)
  $g.DrawImage($img, $dest)
  $g.Dispose()
  return $bmp
}

$png = [System.Drawing.Imaging.ImageFormat]::Png

$f64 = Resize-Square $src 64 $true
$f64.Save((Join-Path $root "favicon.png"), $png)
$f64.Dispose()

$f180 = Resize-Square $src 180 $false
$f180.Save((Join-Path $root "apple-touch-icon.png"), $png)
$f180.Dispose()

$f256 = Resize-Square $src 256 $false
$f256.Save((Join-Path $root "img\mark-256.png"), $png)
$f256.Dispose()

$src.Dispose()
Write-Output "icons written"
