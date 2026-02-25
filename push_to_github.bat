@echo off
echo Running Git Commands...
git init
git add .
git commit -m "first commit - Fixed API issues and updated UI"
git branch -M main
git remote add origin https://github.com/ram-coder-node12/Daily_Motivation.git
git push -u origin main
echo Done.
pause
