param()
{
}

$web = Start-Process -FilePath npm -ArgumentList 'run dev -- --host 0.0.0.0' -WorkingDirectory '.' -NoNewWindow -PassThru
Start-Sleep -Seconds 1
$ele = Start-Process -FilePath npm -ArgumentList 'start' -WorkingDirectory '.\electron-app' -NoNewWindow -PassThru
Start-Sleep -Seconds 1
$expo = Start-Process -FilePath npm -ArgumentList 'start' -WorkingDirectory '.\expo-app' -NoNewWindow -PassThru
Write-Host "Started: WEB($($web.Id)), ELE($($ele.Id)), EXPO($($expo.Id))"
Wait-Process -Id $web.Id, $ele.Id, $expo.Id
