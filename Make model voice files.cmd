@echo off
rem Makes the basic Windows-voice model recordings for "Speak & compare", for every level.
rem Needs the Windows Italian voice: Settings > Time & language > Speech > Add voices > Italian.
node "%~dp0tools\build-model-audio.js" --level 1 %*
node "%~dp0tools\build-model-audio.js" --level 2 %*
node "%~dp0tools\build-model-audio.js" --level 3 %*
echo.
pause
