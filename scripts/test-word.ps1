<#
.SYNOPSIS
  Shaar HaLashon — Lexical Engine CLI Word & Passage Tester.

.DESCRIPTION
  Runs any Hebrew or Aramaic word or full passage through the real JavaScript
  Lexical Engine (lexical-engine.js + lexicon-adult-core.js + lexicon-adult-3a.js +
  lexicon-adult-imported.js) from PowerShell and displays Tier, Confidence,
  Language (Hebrew / Aramaic), Clitics, Candidates, Senses, Roots, and Phrases.

.EXAMPLE
  .\scripts\test-word.ps1 "בַּר"
  .\scripts\test-word.ps1 "בִּנְיָן בָּרִיא עַל גַּבֵּי הַנָּהָר" -Book talmud-torah -Chapter 2 -Halachah 6
  .\scripts\test-word.ps1 "דִּשְׁמַיָּא" -Json
#>
param(
  [Parameter(Mandatory = $true, Position = 0)]
  [string]$Text,
  [string]$Book = '',
  [int]$Chapter = 0,
  [int]$Halachah = 0,
  [switch]$Json
)

$ErrorActionPreference = 'Stop'
$rootDir = Split-Path -Parent $PSScriptRoot
$reDir = Join-Path $rootDir 'reader-engine'

$jsRunner = @"
const fs = require('fs');
const vm = require('vm');
const path = require('path');

const reDir = process.env.SH_RE_DIR;
const text = process.env.SH_TEXT;
const book = process.env.SH_BOOK || '';
const ch = Number(process.env.SH_CH || 0);
const hal = Number(process.env.SH_HAL || 0);

const sandbox = { window: {}, console };
sandbox.globalThis = sandbox;
vm.createContext(sandbox);

['lexical-engine.js', 'lexicon-adult-core.js', 'lexicon-adult-3a.js', 'lexicon-adult-3b.js', 'lexicon-adult-3b2.js', 'lexicon-adult-imported.js'].forEach((f) => {
  const code = fs.readFileSync(path.join(reDir, f), 'utf8');
  vm.runInContext(code, sandbox, { filename: f });
});

const { lexical, adultCore, adultImported } = sandbox.window.ReaderEngine;
const engine = lexical.create({
  profile: 'adult',
  roots: adultCore.roots,
  lexemes: adultCore.lexemes,
  abbreviations: adultCore.abbreviations,
  phrases: adultCore.phrases,
  contextRules: adultCore.contextRules,
  migrations: adultCore.migrations,
  imported: adultImported
});

const tokens = text.trim().split(/\s+/).filter(Boolean);
const ctxBase = book ? { bookId: book, chapter: ch || null, halachahIdx: hal > 0 ? hal - 1 : null } : null;
const phrases = tokens.length >= 2 ? engine.analyzePhrases(tokens, ctxBase) : [];
const occ = Object.create(null);
const results = tokens.map((tok) => {
  const ck = lexical.normalizeConsonantal(tok);
  occ[ck] = (occ[ck] || 0) + 1;
  const ctx = ctxBase ? Object.assign({}, ctxBase, { occurrence: occ[ck] }) : null;
  const res = engine.analyzeWord(tok, ctx);
  const enriched = (res.candidates || []).map((c) => {
    const t = engine.resolveTarget(c.targetId, c.senseId);
    return Object.assign({}, c, {
      resolved: t ? {
        id: t.id,
        kind: t.kind,
        language: t.language || 'hebrew',
        headword: t.headword,
        partOfSpeech: t.partOfSpeech || null,
        binyan: t.binyan || null,
        tooltipGloss: t.tooltipGloss,
        senses: t.senses || [],
        root: t.root || null
      } : null
    });
  });
  return Object.assign({}, res, {
    vocalKey: lexical.normalizeVocalized(tok),
    consKey: ck,
    candidates: enriched
  });
});

console.log(JSON.stringify({ phrases, results }));
"@

function Format-Output($data) {
  if ($Json) {
    $data | ConvertTo-Json -Depth 12
    return
  }
  if ($data.phrases -and $data.phrases.Count -gt 0) {
    Write-Host '=== Matched Phrases ===' -ForegroundColor Yellow
    foreach ($ph in $data.phrases) {
      Write-Host ("  [PHRASE] {0}  =>  {1} ({2})" -f $ph.text, $ph.meaning, $ph.phraseId)
    }
    Write-Host ''
  }
  foreach ($r in $data.results) {
    $tierTxt = if ($r.tier) { "Tier $($r.tier)" } else { 'Maqaf' }
    Write-Host ("Word: {0}  |  {1}  |  confidence={2}  |  analysis={3}  |  match={4}" -f $r.observedForm, $tierTxt, $r.confidence, $r.analysis, $r.surfaceMatch) -ForegroundColor Cyan
    Write-Host ("  keys: vocal='{0}'  cons='{1}'" -f $r.vocalKey, $r.consKey) -ForegroundColor DarkGray
    if (-not $r.candidates -or $r.candidates.Count -eq 0) {
      Write-Host '  -> UNRESOLVED (no confident Hebrew or Aramaic match)' -ForegroundColor Red
      continue
    }
    $i = 0
    foreach ($c in $r.candidates) {
      $i++
      $res = $c.resolved
      if (-not $res) { continue }
      $langTag = if ($res.language -eq 'aramaic') { '[Aramaic]' } else { '[Hebrew]' }
      $secTag = if ($c.isSecondarySplit) { ' [alt. split]' } else { '' }
      $clStr = ''
      if ($c.clitics -and $c.clitics.Count -gt 0) {
        $clStr = (($c.clitics | ForEach-Object { "$($_.form) ($($_.label))" }) -join ' + ') + ' + '
      }
      Write-Host ("  {0}. {1} {2}{3} ({4}) => {5}{6}" -f $i, $langTag, $clStr, $res.headword, $res.id, $res.tooltipGloss, $secTag) -ForegroundColor Green
      if ($c.grammar) { Write-Host ("     grammar: {0}" -f $c.grammar) }
      if ($c.contextNote) { Write-Host ("     passage: {0}" -f $c.contextNote) -ForegroundColor Yellow }
      if ($res.root) { Write-Host ("     root:    {0} ({1}) — {2}" -f $res.root.display, $res.root.id, $res.root.explanation) }
    }
    Write-Host ''
  }
}

$nodeCmd = Get-Command node -ErrorAction SilentlyContinue
if ($nodeCmd) {
  $tmpJs = Join-Path ([System.IO.Path]::GetTempPath()) "sh_cli_$([guid]::NewGuid().ToString('N')).js"
  try {
    [System.IO.File]::WriteAllText($tmpJs, $jsRunner, (New-Object System.Text.UTF8Encoding($false)))
    $env:SH_RE_DIR = $reDir
    $env:SH_TEXT = $Text
    $env:SH_BOOK = $Book
    $env:SH_CH = "$Chapter"
    $env:SH_HAL = "$Halachah"
    [Console]::OutputEncoding = [System.Text.UTF8Encoding]::new($false)
    $raw = & $nodeCmd.Source $tmpJs
    $parsed = ($raw -join "`n") | ConvertFrom-Json
    Format-Output $parsed
  } finally {
    Remove-Item $tmpJs -Force -ErrorAction SilentlyContinue
  }
} else {
  # Fallback: headless Microsoft Edge (zero extra installs needed on Windows!)
  $edge = 'C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe'
  if (-not (Test-Path $edge)) { $edge = 'C:\Program Files\Microsoft\Edge\Application\msedge.exe' }
  if (-not (Test-Path $edge)) { throw 'Neither node.exe nor msedge.exe found to execute Lexical Engine.' }

  $tmpHtml = Join-Path ([System.IO.Path]::GetTempPath()) "sh_cli_$([guid]::NewGuid().ToString('N')).html"
  $tmpOut  = Join-Path ([System.IO.Path]::GetTempPath()) "sh_cli_$([guid]::NewGuid().ToString('N')).txt"
  $tmpProf = Join-Path ([System.IO.Path]::GetTempPath()) "sh_edge_$([guid]::NewGuid().ToString('N'))"
  $fileBase = 'file:///' + (($reDir -replace '\\', '/') -replace ' ', '%20')
  $jsonPayload = (@{ text = $Text; book = $Book; ch = $Chapter; hal = $Halachah } | ConvertTo-Json -Compress)

  $html = @"
<!DOCTYPE html><html><head><meta charset="UTF-8">
<script src="$fileBase/lexical-engine.js"></script>
<script src="$fileBase/lexicon-adult-core.js"></script>
<script src="$fileBase/lexicon-adult-3a.js"></script>
<script src="$fileBase/lexicon-adult-3b.js"></script>
<script src="$fileBase/lexicon-adult-3b2.js"></script>
<script src="$fileBase/lexicon-adult-imported.js"></script>
</head><body><pre id="out"></pre><script>
const input = $jsonPayload;
const { lexical, adultCore, adultImported } = window.ReaderEngine;
const engine = lexical.create({
  profile: 'adult', roots: adultCore.roots, lexemes: adultCore.lexemes,
  abbreviations: adultCore.abbreviations, phrases: adultCore.phrases,
  contextRules: adultCore.contextRules, migrations: adultCore.migrations, imported: adultImported
});
const tokens = input.text.trim().split(/\s+/).filter(Boolean);
const ctxBase = input.book ? { bookId: input.book, chapter: input.ch || null, halachahIdx: input.hal > 0 ? input.hal - 1 : null } : null;
const phrases = tokens.length >= 2 ? engine.analyzePhrases(tokens, ctxBase) : [];
const occ = Object.create(null);
const results = tokens.map((tok) => {
  const ck = lexical.normalizeConsonantal(tok);
  occ[ck] = (occ[ck] || 0) + 1;
  const ctx = ctxBase ? Object.assign({}, ctxBase, { occurrence: occ[ck] }) : null;
  const res = engine.analyzeWord(tok, ctx);
  const enriched = (res.candidates || []).map((c) => {
    const t = engine.resolveTarget(c.targetId, c.senseId);
    return Object.assign({}, c, {
      resolved: t ? { id: t.id, kind: t.kind, language: t.language || 'hebrew', headword: t.headword, partOfSpeech: t.partOfSpeech || null, binyan: t.binyan || null, tooltipGloss: t.tooltipGloss, senses: t.senses || [], root: t.root || null } : null
    });
  });
  return Object.assign({}, res, { vocalKey: lexical.normalizeVocalized(tok), consKey: ck, candidates: enriched });
});
document.getElementById('out').textContent = JSON.stringify({ phrases, results });
</script></body></html>
"@
  try {
    [System.IO.File]::WriteAllText($tmpHtml, $html, (New-Object System.Text.UTF8Encoding($false)))
    $url = 'file:///' + ($tmpHtml -replace '\\', '/')
    Start-Process -FilePath $edge -ArgumentList "--headless","--disable-gpu","--user-data-dir=$tmpProf","--dump-dom",$url -Wait -NoNewWindow -RedirectStandardOutput $tmpOut
    $dom = Get-Content $tmpOut -Raw -Encoding UTF8
    if ($dom -match '(?s)<pre id="out">(.*?)</pre>') {
      $decoded = [System.Net.WebUtility]::HtmlDecode($Matches[1])
      $parsed = $decoded | ConvertFrom-Json
      Format-Output $parsed
    } else {
      throw 'Failed to extract engine JSON from headless Edge.'
    }
  } finally {
    Remove-Item $tmpHtml,$tmpOut -Force -ErrorAction SilentlyContinue
    Remove-Item $tmpProf -Recurse -Force -ErrorAction SilentlyContinue
  }
}
