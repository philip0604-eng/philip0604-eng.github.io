$ErrorActionPreference = 'Stop'
Add-Type -AssemblyName System.Windows.Forms
try {
    $folder = New-Object System.Windows.Forms.FolderBrowserDialog
    $folder.Description = 'Select your GitHub repository folder (containing index.html)'
    if ($folder.ShowDialog() -ne [System.Windows.Forms.DialogResult]::OK) { exit 0 }
    $target = Join-Path $folder.SelectedPath 'index.html'
    if (!(Test-Path -LiteralPath $target -PathType Leaf)) { throw 'index.html not found in selected folder.' }
    $utf8 = New-Object System.Text.UTF8Encoding($false, $true)
    $originalBytes = [IO.File]::ReadAllBytes($target)
    $hasBom = $originalBytes.Length -ge 3 -and $originalBytes[0] -eq 239 -and $originalBytes[1] -eq 187 -and $originalBytes[2] -eq 191
    $offset = if ($hasBom) { 3 } else { 0 }
    $html = $utf8.GetString($originalBytes, $offset, $originalBytes.Length - $offset)
    $patch = [IO.File]::ReadAllText((Join-Path $PSScriptRoot 'latest_research_section.html'), $utf8).Trim()
    $patch = [regex]::Replace($patch, '^<!--.*?-->\s*', '')
    $starts = [regex]::Matches($html, '<div\b(?=[^>]*\bclass\s*=\s*["''][^"'']*\baddition-pathways\b(?=[\s"'']))(?=[^>]*\baria-labelledby\s*=\s*["'']new-reading-threads-heading["''])[^>]*>', 'IgnoreCase')
    if ($starts.Count -ne 1) { throw 'Expected exactly one research section; no changes made.' }
    $start = $starts[0].Index
    $tokens = [regex]::Matches($html.Substring($start), '<\s*(/?)\s*div\b[^>]*>', 'IgnoreCase')
    $depth = 0; $end = -1
    foreach ($token in $tokens) {
        if ($token.Groups[1].Value -eq '/') { $depth-- } else { $depth++ }
        if ($depth -eq 0) { $end = $start + $token.Index + $token.Length; break }
    }
    if ($end -lt 0) { throw 'Unable to locate the end of the section; no changes made.' }
    $old = $html.Substring($start, $end - $start)
    if ($old -notmatch 'new-reading-threads-heading' -or $old -notmatch 'addition-pathways-grid') { throw 'Unexpected section structure; no changes made.' }
    $updated = $html.Substring(0,$start) + $patch + $html.Substring($end)
    if ($updated -eq $html) { Write-Host 'Already updated.'; exit 0 }
    $backup = Join-Path ([IO.Path]::GetTempPath()) ('research-index-backup-' + [guid]::NewGuid().ToString('N') + '.html')
    [IO.File]::WriteAllBytes($backup, $originalBytes)
    $outEncoding = New-Object System.Text.UTF8Encoding($hasBom)
    [IO.File]::WriteAllText($target, $updated, $outEncoding)
    Write-Host 'Updated index.html successfully.'
    Write-Host ('Backup: ' + $backup)
    Write-Host 'Review GitHub Desktop Changes, then Commit and Push.'
} catch { Write-Host ('ERROR: ' + $_.Exception.Message); exit 1 }
