# Export .pptx/.docx files to PDF with PowerPoint/Word so slides keep their diagrams and tables.
# Usage: powershell -NoProfile -File convert_office.ps1 -Src <materials dir> -Dst <out dir> -Folders a,b,c
param(
  [Parameter(Mandatory)] [string] $Src,
  [Parameter(Mandatory)] [string] $Dst,
  [string[]] $Folders,
  [string[]] $Extensions = @('.pptx', '.docx')
)
$ErrorActionPreference = 'Stop'
$Src = (Resolve-Path -LiteralPath $Src).Path
$roots = if ($Folders) { $Folders | ForEach-Object { Join-Path $Src $_ } } else { @($Src) }

$ppt = $null
$word = $null
try {
  foreach ($root in $roots) {
    $files = Get-ChildItem -LiteralPath $root -Recurse -File | Where-Object { $_.Extension -in $Extensions }
    foreach ($f in $files) {
      $rel = $f.FullName.Substring($Src.Length).TrimStart('\')
      $out = Join-Path $Dst ($rel + '.pdf')
      [IO.Directory]::CreateDirectory([IO.Path]::GetDirectoryName($out)) | Out-Null
      if ([IO.File]::Exists($out)) { "SKIP $rel"; continue }
      try {
        if ($f.Extension -eq '.pptx') {
          if (-not $ppt) { $ppt = New-Object -ComObject PowerPoint.Application }
          # ReadOnly = msoTrue, Untitled = msoFalse, WithWindow = msoFalse
          $p = $ppt.Presentations.Open($f.FullName, -1, 0, 0)
          $p.SaveAs($out, 32)  # ppSaveAsPDF
          $p.Close()
        } else {
          if (-not $word) {
            $word = New-Object -ComObject Word.Application
            $word.Visible = $false
            $word.DisplayAlerts = 0
          }
          $d = $word.Documents.Open($f.FullName, $false, $true)  # ConfirmConversions, ReadOnly
          $d.SaveAs2($out, 17)  # wdFormatPDF
          $d.Close(0)
        }
        "OK   $rel"
      } catch {
        "FAIL $rel :: $($_.Exception.Message)"
      }
    }
  }
} finally {
  if ($ppt) { $ppt.Quit(); [void][Runtime.InteropServices.Marshal]::ReleaseComObject($ppt) }
  if ($word) { $word.Quit(); [void][Runtime.InteropServices.Marshal]::ReleaseComObject($word) }
}
