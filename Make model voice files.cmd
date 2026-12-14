@echo off
rem Makes the computer-voice model recordings for "Speak & compare".
rem First add the Italian voice: Settings > Time & language > Speech > Add voices > Italian.
node "%~dp0tools\build-model-audio.js" %*
echo.
pause
