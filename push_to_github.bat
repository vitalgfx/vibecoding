@echo off
echo Initializing Git repository...
git init
git add .
git commit -m "Initial commit of MT Mobiles Landing Page"
git remote add origin https://github.com/vitalgfx/vibecoding.git
git branch -M main
echo Attempting to push to GitHub...
git push -u origin main
pause
