# Publish the website to Cloudflare (effortindia.org) from this PC.
# Normally not needed: every push to GitHub main is built and published by Cloudflare automatically.
# Uses the EFFORT API token in E:\effort ngo\effort android app\deploy\cloudflare-token.local.txt (git-ignored);
# falls back to the EFFORT wrangler login in C:\Users\mohan\.wrangler-effort.
$tokenFile = 'E:\effort ngo\effort android app\deploy\cloudflare-token.local.txt'
if (Test-Path $tokenFile) {
  foreach ($line in Get-Content $tokenFile) {
    if ($line -match '^(CLOUDFLARE_[A-Z_]+)=(.+)$') { Set-Item -Path "env:$($Matches[1])" -Value $Matches[2] }
  }
} else {
  $env:XDG_CONFIG_HOME = 'C:\Users\mohan\.wrangler-effort'
  $env:CLOUDFLARE_ACCOUNT_ID = 'a70113bd52e5064695a6fffd3d23de32'
}
$env:WRANGLER_HIDE_BANNER = 'true'
Set-Location $PSScriptRoot
npx opennextjs-cloudflare build
if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }
npx opennextjs-cloudflare deploy
