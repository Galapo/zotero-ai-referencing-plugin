$ErrorActionPreference = "Stop"

Write-Host "Publishing public repository..."

$PUBLIC_REPO = "..\zotero-ai-referencing-plugin"

if (!(Test-Path "$PUBLIC_REPO\.git")) {
    Write-Host ""
    Write-Host "ERROR:"
    Write-Host "Public repository not initialized."

    exit 1
}

Write-Host ""
Write-Host "Mirroring repository..."

robocopy . $PUBLIC_REPO /MIR `
    /XD `
    .git `
    node_modules `
    .scaffold\build `
    dist `
    .vscode `
    .idea `
    /XF `
    *.log `
    .env

if ($LASTEXITCODE -ge 8) {
    Write-Host ""
    Write-Host "Robocopy failed."

    exit 1
}

Write-Host ""
Write-Host "Creating public .gitignore..."

@"
node_modules/
.scaffold/build/
dist/
*.log
.DS_Store
.env
"@ | Set-Content "$PUBLIC_REPO\.gitignore"

Write-Host ""
Write-Host "Public repository updated successfully."

Write-Host ""
Write-Host "Next steps:"

Write-Host "1. cd $PUBLIC_REPO"
Write-Host "2. npm install"
Write-Host "3. npm run build"

Write-Host ""
Write-Host "Then publish changes:"

Write-Host "4. git add ."
Write-Host "5. git commit -m 'Update public source'"
Write-Host "6. git push"