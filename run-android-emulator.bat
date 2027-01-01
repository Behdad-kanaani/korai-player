@echo off
setlocal
cd /d "%~dp0"

set "SDK_ROOT="
if defined ANDROID_SDK_ROOT if exist "%ANDROID_SDK_ROOT%\platform-tools\adb.exe" set "SDK_ROOT=%ANDROID_SDK_ROOT%"
if not defined SDK_ROOT if defined ANDROID_HOME if exist "%ANDROID_HOME%\platform-tools\adb.exe" set "SDK_ROOT=%ANDROID_HOME%"
if not defined SDK_ROOT if defined LOCALAPPDATA if exist "%LOCALAPPDATA%\Android\Sdk\platform-tools\adb.exe" set "SDK_ROOT=%LOCALAPPDATA%\Android\Sdk"

set "ADB="
if defined SDK_ROOT set "ADB=%SDK_ROOT%\platform-tools\adb.exe"
if not defined ADB (
    where adb >nul 2>nul
    if not errorlevel 1 set "ADB=adb"
)
if not defined ADB (
    echo ERROR: Android SDK platform-tools were not found.
    echo Set ANDROID_SDK_ROOT or install Android SDK platform-tools.
    exit /b 1
)

set "EMULATOR="
if defined SDK_ROOT if exist "%SDK_ROOT%\emulator\emulator.exe" set "EMULATOR=%SDK_ROOT%\emulator\emulator.exe"
if not defined EMULATOR (
    where emulator >nul 2>nul
    if not errorlevel 1 set "EMULATOR=emulator"
)

if not defined KORAI_GRADLE_COMMAND (
    for /d %%D in ("%USERPROFILE%\.gradle\wrapper\dists\gradle-9.6.0-bin\*") do (
        if exist "%%~fD\gradle-9.6.0\bin\gradle.bat" set "KORAI_GRADLE_COMMAND=%%~fD\gradle-9.6.0\bin\gradle.bat"
    )
)

call npm run build:android:debug
if errorlevel 1 exit /b 1

call :find_device
if errorlevel 1 exit /b 1
if not defined DEVICE call :start_emulator
if errorlevel 1 exit /b 1

:emulator_ready
"%ADB%" -s "%DEVICE%" install -r "android\app\build\outputs\apk\debug\app-debug.apk"
if errorlevel 1 exit /b 1

"%ADB%" -s "%DEVICE%" shell am start -n com.korai.player/.MainActivity
if errorlevel 1 exit /b 1

echo KORAI Player is running on %DEVICE%.
exit /b 0

:start_emulator
if not defined EMULATOR goto emulator_missing
set "AVD_NAME=%KORAI_ANDROID_AVD%"
if not defined AVD_NAME call :choose_avd
if errorlevel 1 exit /b 1

echo Starting Android emulator "%AVD_NAME%"...
start "" "%EMULATOR%" -avd "%AVD_NAME%" -no-boot-anim
if errorlevel 1 exit /b 1

set /a WAIT_COUNT=0
:wait_for_device
call :find_device
if errorlevel 1 exit /b 1
if defined DEVICE goto wait_for_boot
set /a WAIT_COUNT+=1
if %WAIT_COUNT% GEQ 60 goto device_timeout
timeout /t 3 /nobreak >nul
goto wait_for_device

:wait_for_boot
set /a WAIT_COUNT=0
:check_boot_status
set "BOOT_FILE=%TEMP%\korai-boot-%RANDOM%-%RANDOM%.txt"
"%ADB%" -s "%DEVICE%" shell getprop sys.boot_completed > "%BOOT_FILE%"
if errorlevel 1 goto boot_status_error
set "BOOT_STATE="
set /p BOOT_STATE=<"%BOOT_FILE%"
del /q "%BOOT_FILE%" >nul 2>nul
if "%BOOT_STATE%"=="1" goto :eof
set /a WAIT_COUNT+=1
if %WAIT_COUNT% GEQ 60 goto boot_timeout
timeout /t 3 /nobreak >nul
goto check_boot_status

:choose_avd
set "AVD_LIST=%TEMP%\korai-avds-%RANDOM%-%RANDOM%.txt"
"%EMULATOR%" -list-avds > "%AVD_LIST%"
if errorlevel 1 goto avd_list_error
for /f "usebackq delims=" %%A in ("%AVD_LIST%") do if not defined AVD_NAME set "AVD_NAME=%%A"
del /q "%AVD_LIST%" >nul 2>nul
if not defined AVD_NAME goto avd_missing
exit /b 0

:find_device
set "DEVICE="
set "DEVICE_LIST=%TEMP%\korai-adb-devices-%RANDOM%-%RANDOM%.txt"
"%ADB%" devices > "%DEVICE_LIST%"
if errorlevel 1 goto adb_list_error
for /f "usebackq tokens=1,2" %%A in ("%DEVICE_LIST%") do (
    if "%%B"=="device" (
        echo %%A | findstr /r /b /c:"emulator-[0-9]" >nul
        if not errorlevel 1 if not defined DEVICE set "DEVICE=%%A"
    )
)
del /q "%DEVICE_LIST%" >nul 2>nul
exit /b 0

:emulator_missing
echo ERROR: Android Emulator was not found in the SDK or PATH.
echo Install the Android Emulator from Android Studio SDK Manager.
exit /b 1

:avd_list_error
del /q "%AVD_LIST%" >nul 2>nul
echo ERROR: Could not list configured Android virtual devices.
exit /b 1

:avd_missing
echo ERROR: No Android virtual device is configured.
echo Create one in Android Studio Device Manager.
exit /b 1

:adb_list_error
del /q "%DEVICE_LIST%" >nul 2>nul
echo ERROR: adb could not list connected devices.
exit /b 1

:device_timeout
echo ERROR: Emulator did not connect to adb within 3 minutes.
exit /b 1

:boot_status_error
del /q "%BOOT_FILE%" >nul 2>nul
echo ERROR: Could not read emulator boot status.
exit /b 1

:boot_timeout
echo ERROR: Emulator did not finish booting within 3 minutes.
exit /b 1
