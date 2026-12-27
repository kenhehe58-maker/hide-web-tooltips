param(
    [string]$Version = "1.0.0"
)

$ErrorActionPreference = "Stop"

$Root = Split-Path -Parent $PSScriptRoot
$ExtDir = Join-Path $Root "extension"
$DistDir = Join-Path $Root "dist"
$ZipPath = Join-Path $DistDir "hide-web-tooltips-v$Version.zip"

if (-not (Test-Path (Join-Path $ExtDir "manifest.json"))) {
    throw "extension/manifest.json not found at $ExtDir"
}

New-Item -ItemType Directory -Force -Path $DistDir | Out-Null
if (Test-Path $ZipPath) {
    Remove-Item -Force $ZipPath
}

# Stage with an `extension/` root folder inside the zip so docs/INSTALL.md matches identically.
$StageDir = Join-Path $DistDir "_stage"
if (Test-Path $StageDir) {
    Remove-Item -Recurse -Force $StageDir
}
New-Item -ItemType Directory -Force -Path (Join-Path $StageDir "extension") | Out-Null
Copy-Item -Recurse -Force (Join-Path $ExtDir "*") (Join-Path $StageDir "extension")

foreach ($doc in @("README.md", "README.vi.md", "LICENSE")) {
    $src = Join-Path $Root $doc
    if (Test-Path $src) {
        Copy-Item -Force $src $StageDir
    }
}

Compress-Archive -Path (Join-Path $StageDir "*") -DestinationPath $ZipPath -CompressionLevel Optimal
Remove-Item -Recurse -Force $StageDir

Write-Host "Packaged: $ZipPath"
