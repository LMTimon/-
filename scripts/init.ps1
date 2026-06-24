$ErrorActionPreference = 'Stop'

Write-Host '正在初始化「字有来处」…' -ForegroundColor Cyan
if (-not (Get-Command node -ErrorAction SilentlyContinue)) {
  throw '未检测到 Node.js，请先安装 Node.js 20.19+ 或 22.12+。'
}

npm install
if (-not (Test-Path '.env')) {
  Copy-Item '.env.example' '.env'
}
npm run test
Write-Host '初始化完成。运行 npm run dev 启动项目。' -ForegroundColor Green
