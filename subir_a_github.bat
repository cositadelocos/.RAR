@echo off
echo --- Inicializando Git...
git init
git add .
git commit -m "preproyectomuseoparatodos1 - subida automatica"

echo.
echo --- Conectando con GitHub (repo: .RAR.git)...
git branch -M main
git remote remove origin
git remote add origin https://github.com/cositadelocos/.RAR.git

echo.
echo --- Subiendo archivos...
git push -u origin main

echo.
echo LISTO! Si viste errores arriba, es probable que necesites instalar Git.
pause