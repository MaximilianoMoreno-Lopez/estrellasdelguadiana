# Reduce un PNG cuadrado a N px. Uso: reducir.ps1 origen.png destino.png 180
param([string]$origen, [string]$destino, [int]$lado)
Add-Type -AssemblyName System.Drawing
$s = [System.Drawing.Image]::FromFile($origen)
$b = New-Object System.Drawing.Bitmap $lado, $lado
$g = [System.Drawing.Graphics]::FromImage($b)
$g.InterpolationMode = 'HighQualityBicubic'
$g.DrawImage($s, 0, 0, $lado, $lado)
$b.Save($destino, [System.Drawing.Imaging.ImageFormat]::Png)
$g.Dispose(); $b.Dispose(); $s.Dispose()
