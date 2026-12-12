# One-off helper: cut Paimon's crown out of the Paimon icon and save a small PNG cursor.
# White hair around the crown is cleared by a flood fill from the edges, so the gold crown
# keeps its own pale highlights. Run it on Windows only; tools/make-cursor.js calls it.
Add-Type -AssemblyName System.Drawing
$ErrorActionPreference = "Stop"

$srcPath = Join-Path $env:TEMP "paimon-full.png"
$outPath = Join-Path (Get-Location) "assets\img\ui\genshin-paimon-cursor.png"

$src = [System.Drawing.Bitmap]::FromFile($srcPath)
Write-Output ("source: " + $src.Width + "x" + $src.Height)

# the gold crown ornament at the top of her head, not the hair or the face
$rect = New-Object System.Drawing.Rectangle(70, 0, 120, 40)
$crop = $src.Clone($rect, $src.PixelFormat)

# draw the crown inside a 40x40 square, keeping its shape and centring it
$size = 40
$dst = New-Object System.Drawing.Bitmap($size, $size, [System.Drawing.Imaging.PixelFormat]::Format32bppArgb)
$g = [System.Drawing.Graphics]::FromImage($dst)
$g.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
$g.PixelOffsetMode = [System.Drawing.Drawing2D.PixelOffsetMode]::HighQuality
$g.Clear([System.Drawing.Color]::Transparent)

$scale = [Math]::Min(($size / $crop.Width), ($size / $crop.Height))
$w = [int][Math]::Round($crop.Width * $scale)
$h = [int][Math]::Round($crop.Height * $scale)
$x0 = [int](($size - $w) / 2)
$y0 = [int](($size - $h) / 2)
$g.DrawImage($crop, (New-Object System.Drawing.Rectangle($x0, $y0, $w, $h)))
$g.Dispose()

function Test-Whitish($c) {
  if ($c.A -lt 40) { return $false }
  $mx = [Math]::Max($c.R, [Math]::Max($c.G, $c.B))
  $mn = [Math]::Min($c.R, [Math]::Min($c.G, $c.B))
  return (($mx - $mn) -lt 30) -and ($mn -gt 180)
}

# flood fill from every edge pixel: white hair touching the border goes transparent
$seen = New-Object 'bool[,]' $size, $size
$queue = New-Object System.Collections.Queue
for ($px = 0; $px -lt $size; $px++) {
  $queue.Enqueue(@($px, 0)); $queue.Enqueue(@($px, ($size - 1)))
}
for ($py = 0; $py -lt $size; $py++) {
  $queue.Enqueue(@(0, $py)); $queue.Enqueue(@(($size - 1), $py))
}
while ($queue.Count -gt 0) {
  $p = $queue.Dequeue()
  $px = $p[0]; $py = $p[1]
  if ($px -lt 0 -or $py -lt 0 -or $px -ge $size -or $py -ge $size) { continue }
  if ($seen[$px, $py]) { continue }
  $seen[$px, $py] = $true
  $c = $dst.GetPixel($px, $py)
  if (-not (Test-Whitish $c)) { continue }
  $dst.SetPixel($px, $py, [System.Drawing.Color]::FromArgb(0, $c.R, $c.G, $c.B))
  $queue.Enqueue(@(($px + 1), $py)); $queue.Enqueue(@(($px - 1), $py))
  $queue.Enqueue(@($px, ($py + 1))); $queue.Enqueue(@($px, ($py - 1)))
}

$dst.Save($outPath, [System.Drawing.Imaging.ImageFormat]::Png)
$dst.Dispose()
$crop.Dispose()
$src.Dispose()

Write-Output ("saved: " + $outPath + " (" + $w + "x" + $h + " crown in " + $size + "x" + $size + ")")
