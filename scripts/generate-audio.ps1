param(
  [ValidateRange(1, 600)]
  [int]$VocabularyLimit = 600,
  [switch]$SkipListening,
  [switch]$Force
)

$ErrorActionPreference = 'Stop'
Add-Type -AssemblyName System.Speech

$projectRoot = Split-Path -Parent $PSScriptRoot
$audioRoot = Join-Path $projectRoot 'public\audio'
$vocabularyRoot = Join-Path $audioRoot 'vocabulary'
$listeningRoot = Join-Path $audioRoot 'listening'
New-Item -ItemType Directory -Force -Path $vocabularyRoot, $listeningRoot | Out-Null

$synth = New-Object System.Speech.Synthesis.SpeechSynthesizer
$englishVoice = $synth.GetInstalledVoices() |
  Where-Object { $_.Enabled -and $_.VoiceInfo.Culture.Name -like 'en-*' } |
  Select-Object -First 1

if (-not $englishVoice) {
  throw 'No installed English Windows speech voice was found.'
}

$synth.SelectVoice($englishVoice.VoiceInfo.Name)
$format = [System.Speech.AudioFormat.SpeechAudioFormatInfo]::new(
  16000,
  [System.Speech.AudioFormat.AudioBitsPerSample]::Sixteen,
  [System.Speech.AudioFormat.AudioChannel]::Mono
)

function Write-SpeechFile {
  param(
    [Parameter(Mandatory = $true)][string]$Text,
    [Parameter(Mandatory = $true)][string]$Path,
    [int]$Rate = 0
  )

  if ((-not $Force) -and (Test-Path -LiteralPath $Path)) {
    return
  }

  $synth.Rate = $Rate
  $synth.SetOutputToWaveFile($Path, $format)
  try {
    $synth.Speak($Text)
  }
  finally {
    $synth.SetOutputToNull()
  }
}

try {
  $vocabularyPath = Join-Path $projectRoot 'public\data\vocabulary.json'
  $vocabularyJson = [System.IO.File]::ReadAllText(
    $vocabularyPath,
    [System.Text.Encoding]::UTF8
  )
  $vocabulary = $vocabularyJson | ConvertFrom-Json
  $words = @(@($vocabulary.words) | Select-Object -First $VocabularyLimit)

  for ($index = 0; $index -lt $words.Count; $index++) {
    $word = $words[$index]
    $target = Join-Path $vocabularyRoot ($word.id + '.wav')
    Write-SpeechFile -Text $word.word -Path $target -Rate -1
    if ((($index + 1) % 50) -eq 0 -or ($index + 1) -eq $words.Count) {
      Write-Output "Vocabulary audio: $($index + 1)/$($words.Count)"
    }
  }

  if (-not $SkipListening) {
    $contentPath = Join-Path $projectRoot 'src\content.ts'
    $source = [System.IO.File]::ReadAllText(
      $contentPath,
      [System.Text.Encoding]::UTF8
    )
    $matches = [regex]::Matches($source, "script:\s*'([^']+)'")
    $scripts = @($matches | ForEach-Object { $_.Groups[1].Value } | Select-Object -Unique)
    if ($scripts.Count -ne 12) {
      throw "Expected 12 listening scripts, found $($scripts.Count)."
    }
    for ($index = 0; $index -lt $scripts.Count; $index++) {
      $name = 'listening-{0:D2}.wav' -f ($index + 1)
      Write-SpeechFile -Text $scripts[$index] -Path (Join-Path $listeningRoot $name) -Rate 0
      Write-Output "Listening audio: $($index + 1)/$($scripts.Count)"
    }
  }
}
finally {
  $synth.Dispose()
}

$files = Get-ChildItem -Recurse -File -LiteralPath $audioRoot
$bytes = ($files | Measure-Object Length -Sum).Sum
Write-Output ("Generated {0} audio files ({1:N1} MB) with {2}." -f $files.Count, ($bytes / 1MB), $englishVoice.VoiceInfo.Name)
