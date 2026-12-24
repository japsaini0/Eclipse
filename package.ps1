$ErrorActionPreference = "Stop"
$build = Resolve-Path "$PSScriptRoot/../Supernova"
$zip = "$PSScriptRoot/SuperNova-Windows-x64.zip"
Push-Location $build
try {
  $files = Get-ChildItem -File -Path *.dll,*.manifest,*.bin,locales/*.pak | ForEach-Object {Resolve-Path $_.FullName -Relative}
  $files += @("supernova.exe","chrome_proxy.exe","chrome_pwa_launcher.exe","notification_helper.exe",
    "resources.pak","chrome_100_percent.pak","chrome_200_percent.pak","icudtl.dat","vk_swiftshader_icd.json",
    "angledata","hyphen-data","resources","MEIPreload","IwaKeyDistribution")
    $archive = [IO.Compression.ZipFile]::Open("$zip.tmp", "Create")
  try {
    foreach ($item in Get-ChildItem -LiteralPath $files -File -Recurse) {
      $entry = $item.FullName.Substring($build.Path.Length+1).Replace('\','/')
      [void][IO.Compression.ZipFileExtensions]::CreateEntryFromFile($archive,$item.FullName,$entry,'Fastest')
    }
    [void][IO.Compression.ZipFileExtensions]::CreateEntryFromFile($archive,(Resolve-Path ../../LICENSE).Path,"LICENSE")
  } finally { $archive.Dispose() }
  Move-Item -LiteralPath "$zip.tmp" -Destination $zip -Force
  
  $page = Join-Path $PSScriptRoot 'index.html'
  $html = [IO.File]::ReadAllText($page)
  $size = [math]::Round((Get-Item $zip).Length / 1000000)
  $digest = (Get-FileHash -LiteralPath $zip).Hash
  $html = $html -replace '(?<=<code id="hash">)[0-9A-F]{64}', $digest
  $html = $html -replace '\d+ MB', "$size MB"
  [IO.File]::WriteAllText($page, $html)
  Get-Item $zip | Select-Object Name,Length
} finally { Pop-Location }


