param(
  [string]$OutputDirectory = (Join-Path $PSScriptRoot '..\..\brand-matrix-site\dist')
)

$ErrorActionPreference = 'Stop'
$projectRoot = (Resolve-Path -LiteralPath (Join-Path $PSScriptRoot '..')).Path
$targetRoot = [System.IO.Path]::GetFullPath($OutputDirectory)

$files = @(
  @{ Source = 'publishing\brand-matrix-shell.css'; Target = 'assets\css\brand-matrix-shell.css' },
  @{ Source = 'assets\css\brand-matrix.css'; Target = 'assets\css\brand-matrix.css' },
  @{ Source = 'assets\js\data\brand-matrix-data.js'; Target = 'assets\js\data\brand-matrix-data.js' },
  @{ Source = 'assets\js\data\garvee-registration-data.js'; Target = 'assets\js\data\garvee-registration-data.js' },
  @{ Source = 'assets\js\data\garvee-store-samples.js'; Target = 'assets\js\data\garvee-store-samples.js' },
  @{ Source = 'assets\js\data\brand-matrix-demo.js'; Target = 'assets\js\data\brand-matrix-demo.js' },
  @{ Source = 'assets\js\features\brand-matrix.js'; Target = 'assets\js\features\brand-matrix.js' }
)

New-Item -ItemType Directory -Path $targetRoot -Force | Out-Null
$shell = Get-Content -LiteralPath (Join-Path $projectRoot 'publishing\brand-matrix-shell.html') -Raw -Encoding UTF8
[System.IO.File]::WriteAllText((Join-Path $targetRoot 'index.html'), $shell, [System.Text.UTF8Encoding]::new($false))
New-Item -ItemType Directory -Path (Join-Path $targetRoot 'pages') -Force | Out-Null
Copy-Item -LiteralPath (Join-Path $projectRoot 'pages\brand-matrix.html') -Destination (Join-Path $targetRoot 'pages\brand-matrix.html') -Force

foreach ($file in $files) {
  $source = Join-Path $projectRoot $file.Source
  $target = Join-Path $targetRoot $file.Target
  New-Item -ItemType Directory -Path (Split-Path -Parent $target) -Force | Out-Null
  Copy-Item -LiteralPath $source -Destination $target -Force
}

Write-Output "品牌矩阵发布文件已生成：$targetRoot"
