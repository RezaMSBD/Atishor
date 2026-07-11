@echo off
title ATISHOR LMS Local Server
cd /d "%~dp0"
echo.
echo Starting ATISHOR LMS...
echo Keep this window open while using the website.
echo.
call npm run dev
echo.
echo The server has stopped. Review any message above.
pause
