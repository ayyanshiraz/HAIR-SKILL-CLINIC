$targetFiles = @(
  "src\app\about\our-story\page.tsx",
  "src\app\hair-transplant\treatments\chinese-hair-transplant\page.tsx",
  "src\app\hair-transplant\treatments\dhi\page.tsx",
  "src\app\hair-transplant\treatments\manual-fue\page.tsx",
  "src\app\hair-transplant\treatments\motorized-fue\page.tsx",
  "src\app\patient-guide\page.tsx",
  "src\app\patient-guide\after\page.tsx",
  "src\app\patient-guide\before\page.tsx",
  "src\app\patient-guide\day-of\page.tsx",
  "src\app\patient-guide\hair-washing\page.tsx",
  "src\app\patient-guide\sterilization\page.tsx"
)

$orgRef = '{ "@id": "https://www.hairskill.com/#organization" }'

function Replace-ClinicSchemaObject {
  param([string]$Text, [string]$Replacement)

  $result = New-Object System.Text.StringBuilder
  $i = 0
  $len = $Text.Length

  while ($i -lt $len) {
    if ($Text[$i] -eq '{') {
      $depth = 1
      $j = $i + 1
      $inString = $false
      $escape = $false

      while ($j -lt $len -and $depth -gt 0) {
        $ch = $Text[$j]
        if ($escape) {
          $escape = $false
        } elseif ($ch -eq '\') {
          $escape = $true
        } elseif ($ch -eq '"') {
          $inString = -not $inString
        } elseif (-not $inString) {
          if ($ch -eq '{') { $depth++ }
          elseif ($ch -eq '}') { $depth-- }
        }
        $j++
      }

      if ($depth -eq 0) {
        $objStr = $Text.Substring($i, $j - $i)
        if ($objStr -match '^\{\s*"@type"\s*:\s*"MedicalClinic"') {
          [void]$result.Append($Replacement)
          $i = $j
          continue
        }
      }
    }

    [void]$result.Append($Text[$i])powershell -ExecutionPolicy Bypass -File .\fix-remaining-schema.ps1
    $i++
  }

  return $result.ToString()
}

foreach ($file in $targetFiles) {
  if (Test-Path $file) {
    $content = Get-Content -Path $file -Raw
    $updated = Replace-ClinicSchemaObject -Text $content -Replacement $orgRef
    if ($updated -ne $content) {
      Set-Content -Path $file -Value $updated -NoNewline
      Write-Host "Updated: $file"
    }
  }
}