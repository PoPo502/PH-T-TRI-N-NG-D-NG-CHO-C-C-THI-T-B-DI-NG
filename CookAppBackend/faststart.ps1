$videoDir = "public\videos"
$tempDir = "public\videos_temp"

if (-Not (Test-Path -Path $tempDir)) {
    New-Item -ItemType Directory -Path $tempDir | Out-Null
}

$videos = Get-ChildItem -Path $videoDir -Filter *.mp4

Write-Host "Found $($videos.Count) videos to process..." -ForegroundColor Cyan

foreach ($video in $videos) {
    $inputFile = $video.FullName
    $outputFile = Join-Path $tempDir $video.Name

    Write-Host "Processing: $($video.Name)" -ForegroundColor Yellow
    
    # -c copy prevents re-encoding -> blazing fast, just restructures the container
    $ffmpegCmd = "ffmpeg -y -v error -i `"$inputFile`" -c copy -movflags +faststart `"$outputFile`""
    Invoke-Expression $ffmpegCmd

    if ($LASTEXITCODE -eq 0 -and (Test-Path $outputFile)) {
        Write-Host "Success! Overwriting original..." -ForegroundColor Green
        Move-Item -Path $outputFile -Destination $inputFile -Force
    } else {
        Write-Host "Error processing: $($video.Name)" -ForegroundColor Red
    }
}

Remove-Item -Path $tempDir -Recurse -Force
Write-Host "All videos optimized for fast web streaming!" -ForegroundColor Magenta
