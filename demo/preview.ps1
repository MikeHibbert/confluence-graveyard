$ErrorActionPreference = "Stop"

Set-Location -LiteralPath $PSScriptRoot

$port = 8739
if ($env:DEMO_PORT) {
    $port = [int]$env:DEMO_PORT
}

$url = "http://127.0.0.1:$port/"
Write-Host "The Confluence Graveyard demo: $url"
Write-Host "This serves the built demo bundle; it does not record or replace evidence/demo.webm."
Write-Host "Press Ctrl+C to stop."

Start-Process $url
python -m http.server $port --bind 127.0.0.1
