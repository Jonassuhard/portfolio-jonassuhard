@echo off
title Cool Bank - installation au college
powershell -NoProfile -ExecutionPolicy Bypass -Command "$s=[IO.File]::ReadAllText('%~f0'); iex ($s.Substring($s.IndexOf('#PS'+'DEBUT')))"
echo.
pause
exit /b
#PSDEBUT
# Cool Bank au college (reseau du Departement 49 qui inspecte le HTTPS) - 10/12/2026.
# 1. trouve CoolBank.exe ; 2. ecrit ca_bundle.crt depuis les certificats de Windows (dont clg49-CA) ;
# 3. override.cfg ; 4. adresse du serveur de la classe ; 5. lance le jeu. Rien n'est supprime.
$ErrorActionPreference = 'Stop'
$adresse = 'wss://extreme-rangers-risks-sierra.trycloudflare.com'
$test = $env:CB_TEST -eq '1'
Write-Host 'Je cherche le jeu Cool Bank...'
$lieux = @("$env:USERPROFILE\Downloads", "$env:USERPROFILE\Desktop", "$env:USERPROFILE\Documents", "$env:USERPROFILE\OneDrive", "$env:PUBLIC\Desktop", 'C:\CoolBank') | Where-Object { Test-Path $_ }
$exe = $lieux | ForEach-Object { Get-ChildItem -Path $_ -Recurse -Depth 3 -File -ErrorAction SilentlyContinue | Where-Object { $_.Name -eq 'CoolBank.exe' -or $_.Name -eq 'CoolBankV4.exe' } } | Sort-Object LastWriteTime -Descending | Select-Object -First 1
if (-not $exe) { Write-Host 'Je ne trouve pas CoolBank.exe. Telecharge le jeu sur cool-bank-v4.vercel.app, puis relance ce fichier.'; return }
$dir = $exe.DirectoryName
Write-Host ('Jeu trouve : ' + $exe.FullName)
if ($test) { $dir = Join-Path $env:TEMP 'cb_test_college'; New-Item -ItemType Directory -Force -Path $dir | Out-Null }
# Certificats de confiance de Windows (racines + intermediaires), au format PEM
$vus = @{}; $sb = New-Object System.Text.StringBuilder
foreach ($magasin in 'Cert:\LocalMachine\Root', 'Cert:\CurrentUser\Root', 'Cert:\LocalMachine\CA', 'Cert:\LocalMachine\AuthRoot') {
  foreach ($c in (Get-ChildItem $magasin -ErrorAction SilentlyContinue)) {
    if ($vus.ContainsKey($c.Thumbprint)) { continue }; $vus[$c.Thumbprint] = 1
    [void]$sb.Append("-----BEGIN CERTIFICATE-----`n" + [Convert]::ToBase64String($c.RawData, 'InsertLineBreaks').Replace("`r", '') + "`n-----END CERTIFICATE-----`n")
  }
}
# Certificat du college (clg49-CA), au cas ou Windows ne l'aurait pas
[void]$sb.Append("-----BEGIN CERTIFICATE-----`nMIIDdTCCAl2gAwIBAgIQLYKRfgSvDYFD3zjURif83jANBgkqhkiG9w0BAQsFADBBMRUwEwYKCZImiZPyLGQBGRYFbG9jYWwxFTATBgoJkiaJk/IsZAEZFgVjbGc0OTERMA8GA1UEAxMIY2xnNDktQ0EwHhcNMjEwOTA3MTQzODU3WhcNNDEwOTA3MTQ0ODU2WjBBMRUwEwYKCZImiZPyLGQBGRYFbG9jYWwxFTATBgoJkiaJk/IsZAEZFgVjbGc0OTERMA8GA1UEAxMIY2xnNDktQ0EwggEiMA0GCSqGSIb3DQEBAQUAA4IBDwAwggEKAoIBAQDIPEjKEdYYu1KsohpQ4Fom/i3T8ySi542M8jFWfxWH7w3Nd360h3N5pcZrhHLd1qEvYhVlrG6IKtZ8rD4sJ9homdrW+ZiEKKIaHEdE071SuX89eZ8foAu3z5ULMM59B/U4MyAPk5yqjXhObU7aNRWhkZzp+CCNhLTMGXjdbflmniEqjC4T5w6UTC39smlFQjizc4mCUADY5H/6LEvmW0DHRrypKQ6Y7tCNtPCymePfoNtSPTf4XhSIgEN1YXrL4kWhJ2ZsADQokDcW2ZQUovIPuVFEPI2NO2H8J36KnvMc9U0K+PKpS5RebmX7SjzZESbvvDqGCldPCx1GF+N+PgoBAgMBAAGjaTBnMBMGCSsGAQQBgjcUAgQGHgQAQwBBMA4GA1UdDwEB/wQEAwIBhjAPBgNVHRMBAf8EBTADAQH/MB0GA1UdDgQWBBQmO0lagx7BR/fi2eDWfqZpgl041zAQBgkrBgEEAYI3FQEEAwIBADANBgkqhkiG9w0BAQsFAAOCAQEAYeRtRBAVkeIKH1gvPjMFkTnSMXfoKG/srSs558Mwsx0SUq+rBCsPrEzEC21RPs6POc1Un6f8/Xxttyplszzq40Usk2kkePWpuJ8csL29VP1z3HkkF6W0IJYRN8BaXm5vmHpkXC8Nb0Es1v20h7sB240wqd1saYbGO6DHDiBeee/kclW2nU/ddbeu7xmmBYINVyx1dI3wZKr7E79xFGqtXCWfb+1gjNShgZp8eDJivo5RHA1MGYz1dyP1hzsPiWeIdp8XCehjv2tZX+fIUqDJYZ70vUJzcYdlc/ViEU/yR7FotQ7SU4kUt0HJMTVCfz2R1IUSyERLKqRuLeH6767baw==`n-----END CERTIFICATE-----`n")
# Liste complete des autorites habituelles (Mozilla), depuis jonassuhard.com
try { [Net.ServicePointManager]::SecurityProtocol = 'Tls12'; $moz = (New-Object Net.WebClient).DownloadString('https://jonassuhard.com/cool-bank/ca_mozilla.crt'); if ($moz -match 'BEGIN CERTIFICATE') { [void]$sb.Append($moz.Replace("`r", '')) ; Write-Host 'Liste complete ajoutee.' } } catch { Write-Host 'Liste complete absente : je garde celle de Windows.' }
$bundle = Join-Path $dir 'ca_bundle.crt'
[IO.File]::WriteAllText($bundle, $sb.ToString())
$clg = @($vus.Keys).Count
$aClg = [bool](Get-ChildItem Cert:\LocalMachine\Root, Cert:\CurrentUser\Root -ErrorAction SilentlyContinue | Where-Object { $_.Subject -like '*clg49*' })
Write-Host ("Certificats : $clg, dont celui du college : " + $(if ($aClg) { 'oui' } else { 'non' }))
# override.cfg : on garde l'ancien, on ajoute seulement la ligne des certificats
$ov = Join-Path $dir 'override.cfg'
$ligne = 'tls/certificate_bundle_override="' + $bundle.Replace('\', '/') + '"'
if (Test-Path $ov) {
  if (-not (Test-Path ($ov + '.avant_college'))) { Copy-Item $ov ($ov + '.avant_college') }
  $t = [IO.File]::ReadAllText($ov)
  if ($t -notmatch 'certificate_bundle_override') { [IO.File]::AppendAllText($ov, "`n[network]`n$ligne`n") }
} else { [IO.File]::WriteAllText($ov, "[network]`n$ligne`n") }
# Adresse du serveur de la classe
$data = Join-Path $dir 'data'; New-Item -ItemType Directory -Force -Path $data | Out-Null
[IO.File]::WriteAllText((Join-Path $data 'classe_adresse.txt'), $adresse + "`n")
if ($test) { Write-Host "TEST : fichiers dans $dir, rien d'autre touche."; return }
[Environment]::SetEnvironmentVariable('COOL_BANK_CLASSE_SOURCE', 'aucune', 'User')
$env:COOL_BANK_CLASSE_SOURCE = 'aucune'
Write-Host 'C''est pret. Le jeu se lance.'
Start-Process -FilePath $exe.FullName -WorkingDirectory $exe.DirectoryName
