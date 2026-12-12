# Publish the website to Cloudflare (effortindia.org).
# Uses the EFFORT Cloudflare login kept in C:\Users\mohan\.wrangler-effort (renews itself;
# the separate mahatharise login on this PC is not touched).
$env:XDG_CONFIG_HOME = 'C:\Users\mohan\.wrangler-effort'
$env:WRANGLER_HIDE_BANNER = 'true'
$env:CLOUDFLARE_ACCOUNT_ID = 'a70113bd52e5064695a6fffd3d23de32'
Set-Location $PSScriptRoot
npx opennextjs-cloudflare build
if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }
npx opennextjs-cloudflare deploy
