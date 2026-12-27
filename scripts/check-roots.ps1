# Automated Cross-Check: verifies every matchTerm in hebrew-rich-cards.js
# against our Hebrew->English dictionaries and flags any likely root/meaning mismatch or duplicate matchTerm.
$ErrorActionPreference = 'Stop'

# 1. Load all dictionary entries (plain Hebrew -> English meaning)
$dictFiles = @(
  'reader-engine\hebrew-dict.js',
  'reader-engine\hebrew-dict-rambam.js',
  'reader-engine\hebrew-dict-library.js',
  'reader-engine\hebrew-dict-sefaria.js'
)
$dict = @{}
foreach ($df in $dictFiles) {
  $raw = (Get-Content $df -Raw -Encoding UTF8) -replace '[\u0591-\u05C7]', ''
  foreach ($m in [regex]::Matches($raw, "'([\u05D0-\u05EA]+)'\s*:\s*'([^']*)'")) {
    $k = $m.Groups[1].Value
    if (-not $dict.ContainsKey($k)) { $dict[$k] = $m.Groups[2].Value }
  }
}

# 2. Parse RICH_CARDS entries
$rcRaw = (Get-Content 'reader-engine\hebrew-rich-cards.js' -Raw -Encoding UTF8) -replace '[\u0591-\u05C7]', ''
$blocks = [regex]::Matches($rcRaw, "'([^']+)'\s*:\s*\{\s*key:\s*'[^']+',\s*headword:\s*'([^']+)',\s*root:\s*'([^']+)',\s*core:\s*'([^']+)',[\s\S]*?matchTerms:\s*\[([^\]]*)\]")

$seenTerms = @{}
$dupes = @()
$suspects = @()
$stop = @('to','the','a','an','of','in','for','and','or','is','be','he','she','it','they','we','you','his','her','its','their','our','your','my','him','them','us','one','ones','who','whom','whose','that','which','with','from','as','on','by','at','are','was','were','will','not','very','pl','sg','lit','when','if','into','out','up','m','f')
$irreg = @{
  taught='teach'; went='go'; spoke='speak'; spoken='speak'; said='say';
  saw='see'; seen='see'; sees='see'; gave='give'; given='give'; took='take'; taken='take';
  found='find'; made='make'; did='do'; done='do'; wrote='writ'; written='writ';
  forgave='forgiv'; forgiven='forgiv'; sat='sit'; stood='stand'; rose='rise';
  risen='rise'; arise='rise'; arose='rise'; came='come'; brought='bring';
  bought='buy'; sold='sell'; kept='keep'; dies='die'; died='die';
  lost='lose'; thought='think'; knew='know'; known='know'; heard='hear';
  ate='eat'; eaten='eat'; drank='drink'; forgotten='forget'; forgot='forget';
  created='creat'; blessed='bless'; redeemed='redeem'
}

foreach ($b in $blocks) {
  $rootKey = $b.Groups[1].Value
  $head = $b.Groups[2].Value
  $core = $b.Groups[4].Value
  $termsRaw = $b.Groups[5].Value
  $terms = [regex]::Matches($termsRaw, "'([^']+)'") | ForEach-Object { $_.Groups[1].Value }

  $fullMatch = $b.Value.ToLower()

  foreach ($t in $terms) {
    if ($seenTerms.ContainsKey($t) -and $seenTerms[$t] -ne $rootKey) {
      $dupes += "$t : $($seenTerms[$t]) vs $rootKey"
    }
    $seenTerms[$t] = $rootKey

    if ($dict.ContainsKey($t)) {
      $dMean = $dict[$t].ToLower()
      $words = [regex]::Matches($dMean, '[a-z]{2,}') | ForEach-Object { $_.Value } | Where-Object { $stop -notcontains $_ }
      if ($words.Count -gt 0) {
        $overlap = $false
        foreach ($rawW in $words) {
          $w = if ($irreg.ContainsKey($rawW)) { $irreg[$rawW] } elseif ($rawW.Length -ge 4) { $rawW -replace '(ing|ed|s)$','' } else { $rawW }
          $stem = if ($w.Length -ge 5) { $w.Substring(0, 4) } elseif ($w.Length -ge 2) { $w } else { $rawW }
          if ($fullMatch.Contains($stem)) { $overlap = $true; break }
        }
        if (-not $overlap) {
          $suspects += [PSCustomObject]@{
            Root = $rootKey
            Term = $t
            DictMeaning = $dict[$t]
            Core = $core.Substring(0, [Math]::Min(75, $core.Length))
          }
        }
      }
    }
  }
}

Write-Output "Checked $($blocks.Count) rich roots ($($seenTerms.Count) matchTerms)."
Write-Output "Duplicate matchTerms across roots: $($dupes.Count)"
$dupes | ForEach-Object { Write-Output "  DUPE: $_" }
Write-Output "Suspect dictionary-vs-root mismatches (review manually): $($suspects.Count)"
$suspects | Format-Table -AutoSize | Out-String -Width 200
