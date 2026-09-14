$ErrorActionPreference='Stop'
$singleDir=Split-Path -Parent $MyInvocation.MyCommand.Path
$nativeDir=Split-Path -Parent $singleDir
& (Join-Path $nativeDir 'build.ps1')
if($LASTEXITCODE-ne 0){throw 'Native build failed.'}
Add-Type -AssemblyName System.Drawing
$sourceBitmap=New-Object System.Drawing.Bitmap (Join-Path $nativeDir '..\icon-512.png')
$sizedBitmap=New-Object System.Drawing.Bitmap $sourceBitmap,([Drawing.Size]::new(64,64))
$appIcon=[System.Drawing.Icon]::FromHandle($sizedBitmap.GetHicon())
$iconStream=[IO.File]::Create((Join-Path $singleDir 'app.ico'))
$appIcon.Save($iconStream)
$iconStream.Dispose(); $appIcon.Dispose(); $sizedBitmap.Dispose(); $sourceBitmap.Dispose()
Remove-Item -LiteralPath (Join-Path $singleDir 'ui.zip') -Force -ErrorAction SilentlyContinue
Compress-Archive -Path (Join-Path $nativeDir 'bin\Release\ui') -DestinationPath (Join-Path $singleDir 'ui.zip') -CompressionLevel Optimal
$msbuild='C:\Windows\Microsoft.NET\Framework64\v4.0.30319\MSBuild.exe'
& $msbuild (Join-Path $singleDir 'ShootRecorderPro.SingleExe.csproj') /t:Rebuild /p:Configuration=Release /verbosity:minimal
if($LASTEXITCODE-ne 0){throw 'Single EXE build failed.'}
$buildNumber='003'
$releaseName="Shoot Recorder C# $buildNumber.exe"
$dist=Join-Path $nativeDir ("..\dist\"+$releaseName)
Copy-Item -LiteralPath (Join-Path $singleDir ("bin\Release\"+$releaseName)) -Destination $dist -Force
Unblock-File -LiteralPath $dist
Write-Host "Built single executable: $dist"
