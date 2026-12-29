# =========================================================================
# Shaar HaLashon — Lexicon Structural, Hygiene & Collision Audit Script
# Run via: Invoke-Expression (Get-Content scripts\check-lexicon.ps1 -Raw -Encoding UTF8)
# =========================================================================

$ErrorActionPreference = 'Stop'

$lexFiles = Get-ChildItem 'reader-engine\lexicon-adult-*.js' | Sort-Object Name
$coreFiles = $lexFiles | Where-Object { $_.Name -ne 'lexicon-adult-imported.js' }
$impFile = $lexFiles | Where-Object { $_.Name -eq 'lexicon-adult-imported.js' }

$rootIds = New-Object 'System.Collections.Generic.List[string]'
$lexIds = New-Object 'System.Collections.Generic.List[string]'
$senseIds = New-Object 'System.Collections.Generic.List[string]'
$abbrIds = New-Object 'System.Collections.Generic.List[string]'
$phraseIds = New-Object 'System.Collections.Generic.List[string]'
$impIds = New-Object 'System.Collections.Generic.List[string]'

$allCoreText = ''
foreach ($f in $coreFiles) {
  $t = Get-Content $f.FullName -Raw -Encoding UTF8
  $allCoreText += "`n" + $t
  foreach ($m in [regex]::Matches($t, "'(root\.[^']+)'\s*:\s*\{")) { $rootIds.Add($m.Groups[1].Value) }
  foreach ($m in [regex]::Matches($t, "'(lex\.[^']+)'\s*:\s*\{")) { $lexIds.Add($m.Groups[1].Value) }
  foreach ($m in [regex]::Matches($t, "id:\s*'(sense\.[^']+)'")) { $senseIds.Add($m.Groups[1].Value) }
  foreach ($m in [regex]::Matches($t, "'(abbr\.[^']+)'\s*:\s*\{")) { $abbrIds.Add($m.Groups[1].Value) }
  foreach ($m in [regex]::Matches($t, "'(phrase\.[^']+)'\s*:\s*\{")) { $phraseIds.Add($m.Groups[1].Value) }
}

$impText = if ($impFile) { Get-Content $impFile.FullName -Raw -Encoding UTF8 } else { '' }
foreach ($m in [regex]::Matches($impText, "'(imp\.\d+)'\s*:\s*\{")) { $impIds.Add($m.Groups[1].Value) }

$rootSet = New-Object 'System.Collections.Generic.HashSet[string]'
$rootIds | ForEach-Object { [void]$rootSet.Add($_) }
$lexSet = New-Object 'System.Collections.Generic.HashSet[string]'
$lexIds | ForEach-Object { [void]$lexSet.Add($_) }
$senseSet = New-Object 'System.Collections.Generic.HashSet[string]'
$senseIds | ForEach-Object { [void]$senseSet.Add($_) }

# 1. Duplicate ID check
$allIds = @($rootIds) + @($lexIds) + @($senseIds) + @($abbrIds) + @($phraseIds) + @($impIds)
$dups = $allIds | Group-Object | Where-Object { $_.Count -gt 1 }

# 2. Dangling reference check
$danglingRoots = @()
foreach ($m in [regex]::Matches($allCoreText, "rootId:\s*'([^']+)'")) {
  if (-not $rootSet.Contains($m.Groups[1].Value)) { $danglingRoots += $m.Groups[1].Value }
}
$danglingLex = @()
foreach ($m in [regex]::Matches($allCoreText, "lexemeId:\s*'([^']+)'")) {
  if (-not $lexSet.Contains($m.Groups[1].Value)) { $danglingLex += $m.Groups[1].Value }
}
$danglingSense = @()
foreach ($m in [regex]::Matches($allCoreText, "preferredSenseId:\s*'([^']+)'")) {
  if (-not $senseSet.Contains($m.Groups[1].Value)) { $danglingSense += $m.Groups[1].Value }
}

# 3. Unicode hygiene & Adult/Kids isolation check
$hasCgj = $allCoreText.Contains([char]0x034F) -or $impText.Contains([char]0x034F)
$idxHtml = Get-Content 'adult-seforim\index.html' -Raw -Encoding UTF8
$loadsKidsScript = $idxHtml -match '<script[^>]+hebrew-dict\.js'

# 4. Consonantal homograph collision report across reviewed lexemes
$byCons = @{}
foreach ($m in [regex]::Matches($allCoreText, "(?s)'(lex\.[^']+)'\s*:\s*\{.*?headword:\s*\{\s*vocalized:\s*'([^']+)'")) {
  $id = $m.Groups[1].Value
  $voc = $m.Groups[2].Value
  $cons = [regex]::Replace($voc, '[\u0591-\u05BD\u05BF\u05C1-\u05C2\u05C4-\u05C5\u05C7]', '')
  if (-not $byCons.ContainsKey($cons)) { $byCons[$cons] = @() }
  $byCons[$cons] += "$voc ($id)"
}
$homographs = $byCons.GetEnumerator() | Where-Object { $_.Value.Count -gt 1 }

Write-Host "=== Shaar HaLashon Lexicon Audit ==="
Write-Host "Core files: $($coreFiles.Count) | Roots: $($rootIds.Count) | Lexemes: $($lexIds.Count) | Senses: $($senseIds.Count) | Abbrs: $($abbrIds.Count) | Phrases: $($phraseIds.Count) | Imported: $($impIds.Count)"
Write-Host "Duplicate IDs: $($dups.Count)"
Write-Host "Dangling rootIds: $($danglingRoots.Count) | Dangling lexemeIds: $($danglingLex.Count) | Dangling senseIds: $($danglingSense.Count)"
Write-Host "Stray U+034F: $hasCgj | Adult loads Kids <script>: $loadsKidsScript"
Write-Host "Tracked consonantal homographs ($($homographs.Count)):"
foreach ($h in ($homographs | Sort-Object Name)) {
  Write-Host "  $($h.Key): $($h.Value -join '  |  ')"
}
if ($dups.Count -gt 0) { Write-Host "ERROR DUPLICATES: $($dups.Name -join ', ')" }
if ($danglingRoots.Count -gt 0) { Write-Host "ERROR DANGLING ROOTS: $($danglingRoots -join ', ')" }
if ($danglingLex.Count -gt 0) { Write-Host "ERROR DANGLING LEXEMES: $($danglingLex -join ', ')" }
if ($danglingSense.Count -gt 0) { Write-Host "ERROR DANGLING SENSES: $($danglingSense -join ', ')" }
