$ErrorActionPreference = 'Stop'
$projectRoot = $PSScriptRoot
$skillNames = @('threejs-engineering', 'webgl-performance')
$backupRoot = Join-Path $projectRoot 'skill-discovery-backups'
$utf8 = New-Object System.Text.UTF8Encoding($false, $true)

# Validate both originals and their byte-for-byte backups before writing either file.
$repairs = foreach ($name in $skillNames) {
    $path = Join-Path $projectRoot ".agents/skills/$name/SKILL.md"
    $backupPath = Join-Path $backupRoot "$name.SKILL.md.before-bom-fix.bak"
    $bytes = [System.IO.File]::ReadAllBytes($path)
    $backupBytes = [System.IO.File]::ReadAllBytes($backupPath)
    $hasBom = $bytes.Length -ge 3 -and $bytes[0] -eq 239 -and $bytes[1] -eq 187 -and $bytes[2] -eq 191
    if (-not $hasBom) {
        Write-Output "$name already has no UTF-8 BOM; skipped."
        continue
    }
    if ([Convert]::ToBase64String($bytes) -cne [Convert]::ToBase64String($backupBytes)) {
        throw "The original changed since backup: $path. No repair was started."
    }
    $text = $utf8.GetString($bytes, 3, $bytes.Length - 3)
    if (-not $text.StartsWith("---`r`n") -and -not $text.StartsWith("---`n")) {
        throw "Unexpected opening delimiter: $path"
    }
    [PSCustomObject]@{ Path = $path; Bytes = [byte[]]$bytes[3..($bytes.Length - 1)] }
}

foreach ($repair in $repairs) {
    if ($repair -is [string]) { Write-Output $repair; continue }
    [System.IO.File]::WriteAllBytes($repair.Path, $repair.Bytes)
    $actual = [System.IO.File]::ReadAllBytes($repair.Path)
    if ([Convert]::ToBase64String($actual) -cne [Convert]::ToBase64String($repair.Bytes)) {
        throw "Verification failed: $($repair.Path)"
    }
    Write-Output "Removed only the UTF-8 BOM and verified all remaining bytes: $($repair.Path)"
}
