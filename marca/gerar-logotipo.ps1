Add-Type -AssemblyName PresentationCore, WindowsBase
$ErrorActionPreference = 'Stop'
$inv = [Globalization.CultureInfo]::InvariantCulture
$dir = "C:\Cloude\Titulo USG\marca"
$simbPath = "$dir\simbolo-512.png"
$simbB64 = [Convert]::ToBase64String([IO.File]::ReadAllBytes($simbPath))
$fs = [IO.File]::OpenRead($simbPath); $simb = [Windows.Media.Imaging.BitmapDecoder]::Create($fs, 'PreservePixelFormat', 'OnLoad').Frames[0]; $fs.Close()
$fam = [Windows.Media.FontFamily]::new("Bahnschrift")

function New-Texto([string]$t, $weight, $stretch, [double]$size, [double]$track) {
  # geometria do texto com espaçamento entre letras (track, em fração do tamanho)
  $tf = [Windows.Media.Typeface]::new($fam, [Windows.FontStyles]::Normal, $weight, $stretch)
  $grp = [Windows.Media.GeometryGroup]::new(); $grp.FillRule = 'Nonzero'
  $x = 0.0
  foreach ($ch in $t.ToCharArray()) {
    $ft = [Windows.Media.FormattedText]::new([string]$ch, $inv, 'LeftToRight', $tf, $size, [Windows.Media.Brushes]::Black, 1.0)
    $g = $ft.BuildGeometry([Windows.Point]::new($x, 0))
    $grp.Children.Add($g)
    $x += $ft.WidthIncludingTrailingWhitespace + $track * $size
  }
  return $grp
}
function Fit-Texto([string]$t, $weight, $stretch, [double]$track, [double]$larg) {
  $g0 = New-Texto $t $weight $stretch 100 $track
  $s = 100 * $larg / $g0.Bounds.Width
  return New-Texto $t $weight $stretch $s $track
}
function Pos([Windows.Media.Geometry]$g, [double]$x, [double]$y) {
  # move a geometria para que a tinta comece em (x, y)
  $b = $g.Bounds
  $p = [Windows.Media.PathGeometry]::CreateFromGeometry($g)
  $p.Transform = [Windows.Media.TranslateTransform]::new($x - $b.X, $y - $b.Y)
  return $p
}
function PathData([Windows.Media.Geometry]$g) { ($g.ToString($inv)) -replace '^F[01]\s*', '' }

function Save-Logo([string]$nome, [int]$W, [int]$H, $simbRect, $linhas, [string]$fundo) {
  # linhas: lista de @{g=geometria; cor="#hex"}
  $svg = New-Object Text.StringBuilder
  [void]$svg.Append("<svg xmlns=`"http://www.w3.org/2000/svg`" xmlns:xlink=`"http://www.w3.org/1999/xlink`" viewBox=`"0 0 $W $H`" width=`"$W`" height=`"$H`">`n<title>Escola de Ultrassonografia Toledo</title>`n")
  if ($fundo) { [void]$svg.Append("<rect width=`"$W`" height=`"$H`" fill=`"$fundo`"/>`n") }
  [void]$svg.Append(("<image x=`"{0}`" y=`"{1}`" width=`"{2}`" height=`"{2}`" xlink:href=`"data:image/png;base64,{3}`"/>`n" -f $simbRect[0].ToString($inv), $simbRect[1].ToString($inv), $simbRect[2].ToString($inv), $simbB64))
  foreach ($l in $linhas) { $m = $l.g.Transform.Value; [void]$svg.Append(("<path fill=`"{0}`" transform=`"translate({1} {2})`" d=`"{3}`"/>`n" -f $l.cor, $m.OffsetX.ToString($inv), $m.OffsetY.ToString($inv), (PathData $l.g))) }
  [void]$svg.Append("</svg>`n")
  [IO.File]::WriteAllText("$dir\$nome.svg", $svg.ToString(), [Text.UTF8Encoding]::new($false))

  $dv = [Windows.Media.DrawingVisual]::new(); $dc = $dv.RenderOpen()
  if ($fundo) { $dc.DrawRectangle([Windows.Media.BrushConverter]::new().ConvertFromString($fundo), $null, [Windows.Rect]::new(0, 0, $W, $H)) }
  $dc.DrawImage($simb, [Windows.Rect]::new($simbRect[0], $simbRect[1], $simbRect[2], $simbRect[2]))
  foreach ($l in $linhas) { $dc.DrawGeometry([Windows.Media.BrushConverter]::new().ConvertFromString($l.cor), $null, $l.g) }
  $dc.Close()
  $rtb = [Windows.Media.Imaging.RenderTargetBitmap]::new($W, $H, 96, 96, [Windows.Media.PixelFormats]::Pbgra32); $rtb.Render($dv)
  $enc = [Windows.Media.Imaging.PngBitmapEncoder]::new(); $enc.Frames.Add([Windows.Media.Imaging.BitmapFrame]::Create($rtb))
  $o = [IO.File]::Create("$dir\$nome.png"); $enc.Save($o); $o.Close()
}

$L1 = "ESCOLA DE ULTRASSONOGRAFIA"; $L2 = "TOLEDO"; $L3 = "ENSINO ESPECIALIZADO EM IMAGEM"
$WB = [Windows.FontWeights]::Bold; $SB = [Windows.FontWeights]::SemiBold
$CN = [Windows.FontStretches]::Condensed; $NO = [Windows.FontStretches]::Normal

function Bloco([double]$larg) {
  $g1 = Fit-Texto $L1 $WB $CN 0.02 $larg
  $g2 = Fit-Texto $L2 $WB $NO 0.10 $larg
  $g3 = Fit-Texto $L3 $SB $NO 0.03 $larg
  $h1 = $g1.Bounds.Height; $h2 = $g2.Bounds.Height; $h3 = $g3.Bounds.Height
  $gapA = $h1 * 0.42; $gapB = $h1 * 0.62
  return @{ g1 = $g1; g2 = $g2; g3 = $g3; h1 = $h1; h2 = $h2; h3 = $h3; gapA = $gapA; gapB = $gapB; total = $h1 + $gapA + $h2 + $gapB + $h3 }
}

# ---------- horizontal ----------
$W = 2000; $H = 720; $D = 560; $sx = 60; $sy = ($H - $D) / 2
$larg = 1230; $tx = $sx + $D + 80
$bl = Bloco $larg
$ty = ($H - $bl.total) / 2
$p1 = Pos $bl.g1 $tx $ty
$p2 = Pos $bl.g2 $tx ($ty + $bl.h1 + $bl.gapA)
$p3 = Pos $bl.g3 $tx ($ty + $bl.h1 + $bl.gapA + $bl.h2 + $bl.gapB)
Save-Logo "logotipo-horizontal" $W $H @($sx, $sy, $D) @(@{g = $p1; cor = "#1D1D1B" }, @{g = $p2; cor = "#1D1D1B" }, @{g = $p3; cor = "#5F6368" }) ""
Save-Logo "logotipo-horizontal-fundo-escuro" $W $H @($sx, $sy, $D) @(@{g = $p1; cor = "#F2F0EA" }, @{g = $p2; cor = "#F2F0EA" }, @{g = $p3; cor = "#C9A246" }) "#0D3832"

# ---------- vertical ----------
$W = 1200; $H = 1200; $D = 520; $sx = ($W - $D) / 2; $sy = 124
$larg = 980; $bl = Bloco $larg; $tx = ($W - $larg) / 2; $ty = $sy + $D + 80
$p1 = Pos $bl.g1 $tx $ty
$p2 = Pos $bl.g2 $tx ($ty + $bl.h1 + $bl.gapA)
$p3 = Pos $bl.g3 $tx ($ty + $bl.h1 + $bl.gapA + $bl.h2 + $bl.gapB)
Save-Logo "logotipo-vertical" $W $H @($sx, $sy, $D) @(@{g = $p1; cor = "#1D1D1B" }, @{g = $p2; cor = "#1D1D1B" }, @{g = $p3; cor = "#5F6368" }) ""
"ok; altura do bloco vertical termina em " + ($ty + $bl.total)
Get-ChildItem $dir -Filter "logotipo*" | Select-Object Name, Length
