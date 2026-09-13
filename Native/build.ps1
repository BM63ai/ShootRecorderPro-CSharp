$ErrorActionPreference = 'Stop'
$projectDir = Split-Path -Parent $MyInvocation.MyCommand.Path
$libDir = Join-Path $projectDir 'lib'
$webViewSource = 'C:\Program Files\VEGAS\VEGAS Pro 19.0'

New-Item -ItemType Directory -Force -Path $libDir | Out-Null
Copy-Item -LiteralPath (Join-Path $webViewSource 'Microsoft.Web.WebView2.Core.dll') -Destination $libDir -Force
Copy-Item -LiteralPath (Join-Path $webViewSource 'Microsoft.Web.WebView2.WinForms.dll') -Destination $libDir -Force
Copy-Item -LiteralPath (Join-Path $webViewSource 'runtimes\win-x64\native\WebView2Loader.dll') -Destination $libDir -Force

$msbuild = 'C:\Windows\Microsoft.NET\Framework64\v4.0.30319\MSBuild.exe'
& $msbuild (Join-Path $projectDir 'ShootRecorderPro.Native.csproj') /t:Rebuild /p:Configuration=Release /verbosity:minimal
if ($LASTEXITCODE -ne 0) { throw "Native build failed with exit code $LASTEXITCODE" }

$output = Join-Path $projectDir 'bin\Release'
Copy-Item -LiteralPath (Join-Path $libDir 'WebView2Loader.dll') -Destination $output -Force
Write-Host "Built: $(Join-Path $output 'Shoot Recorder Pro.exe')"
