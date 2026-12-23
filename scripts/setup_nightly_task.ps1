# Registers a daily 2:00 AM Windows Scheduled Task for nightly_news_sync.py
$ProjectDir = Split-Path -Parent $PSScriptRoot
$PythonExe = $env:PYTHON_EXECUTABLE
if (-not $PythonExe) {
    $candidates = @()
    $candidates += Get-ChildItem -Path "$env:LOCALAPPDATA\Programs\Python\Python*\python.exe" -ErrorAction SilentlyContinue | Sort-Object FullName -Descending | ForEach-Object { $_.FullName }
    $cmd = Get-Command python -ErrorAction SilentlyContinue | Where-Object { $_.Source -notlike "*WindowsApps*" } | Select-Object -First 1
    if ($cmd) { $candidates += $cmd.Source }

    foreach ($cand in $candidates) {
        & $cand -c "import feedparser, pymysql, bs4, requests, dotenv" 2>$null
        if ($LASTEXITCODE -eq 0) {
            $PythonExe = $cand
            break
        }
    }
    if (-not $PythonExe -and $candidates.Count -gt 0) {
        $PythonExe = $candidates[0]
    }
}
if (-not $PythonExe -or -not (Test-Path $PythonExe)) {
    throw "Python executable not found. Set PYTHON_EXECUTABLE environment variable."
}
$ScriptPath = "$ProjectDir\scripts\nightly_news_sync.py"
$TaskName = "InternationalPostNightlyNewsSync"

$Action = New-ScheduledTaskAction -Execute $PythonExe -Argument "`"$ScriptPath`"" -WorkingDirectory $ProjectDir
$Trigger = New-ScheduledTaskTrigger -Daily -At 2:00AM
$Settings = New-ScheduledTaskSettingsSet -AllowStartIfOnBatteries -DontStopIfGoingOnBatteries -StartWhenAvailable

Register-ScheduledTask -TaskName $TaskName -Action $Action -Trigger $Trigger -Settings $Settings -Description "Nightly global news ingestion for THE INTERNATIONAL POST CMS" -Force
Write-Host "Scheduled task '$TaskName' registered to run daily at 2:00 AM."
