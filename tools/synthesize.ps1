# Synthesizes WAV files with a Windows (OneCore) voice.
# Called by build-model-audio.js:  -Jobs <json file of [{key,text}]> -OutDir <folder> -Lang it
param([Parameter(Mandatory)][string]$Jobs, [Parameter(Mandatory)][string]$OutDir, [string]$Lang = "it", [double]$Rate = 0.85)
$ErrorActionPreference = "Stop"
Add-Type -AssemblyName System.Runtime.WindowsRuntime
$null = [Windows.Media.SpeechSynthesis.SpeechSynthesizer, Windows.Media.SpeechSynthesis, ContentType = WindowsRuntime]
$asTask = ([System.WindowsRuntimeSystemExtensions].GetMethods() | Where-Object {
    $_.Name -eq 'AsTask' -and $_.GetParameters().Count -eq 1 -and $_.GetParameters()[0].ParameterType.Name -eq 'IAsyncOperation`1' })[0]
function Wait-Op($op, [Type]$type) { $t = $asTask.MakeGenericMethod($type).Invoke($null, @($op)); $t.Wait(-1) | Out-Null; $t.Result }

$voice = [Windows.Media.SpeechSynthesis.SpeechSynthesizer]::AllVoices | Where-Object { $_.Language -like "$Lang*" } | Select-Object -First 1
if (-not $voice) {
    Write-Output "NO_VOICE: no '$Lang' voice is installed. Add it in Settings > Time & language > Speech > Add voices."
    exit 2
}
$synth = New-Object Windows.Media.SpeechSynthesis.SpeechSynthesizer
$synth.Voice = $voice
try { $synth.Options.SpeakingRate = $Rate } catch { }
$list = Get-Content -Raw -Encoding UTF8 $Jobs | ConvertFrom-Json
New-Item -ItemType Directory -Force $OutDir | Out-Null
foreach ($j in $list) {
    $stream = Wait-Op ($synth.SynthesizeTextToStreamAsync($j.text)) ([Windows.Media.SpeechSynthesis.SpeechSynthesisStream])
    $in = [System.IO.WindowsRuntimeStreamExtensions]::AsStreamForRead($stream.GetInputStreamAt(0))
    $fs = [System.IO.File]::Create((Join-Path $OutDir ($j.key + ".wav")))
    $in.CopyTo($fs); $fs.Close(); $in.Dispose(); $stream.Dispose()
}
Write-Output ("VOICE: " + $voice.DisplayName + " (" + $voice.Language + "), files: " + $list.Count)
