#!/usr/bin/env node
'use strict';

const { spawnSync } = require('node:child_process');

const REQUIRED_GRADLE_VERSION = '9.6.0';
const gradleCommand = process.env.KORAI_GRADLE_COMMAND || (process.platform === 'win32' ? 'gradle.bat' : 'gradle');
const useShell = process.platform === 'win32';

function run(command, args, options = {}) {
  return spawnSync(command, args, {
    cwd: process.cwd(),
    encoding: 'utf8',
    shell: useShell,
    ...options,
  });
}

const versionResult = run(gradleCommand, ['--version']);
if (versionResult.error || versionResult.status !== 0) {
  console.error(`KORAI Android build requires Gradle ${REQUIRED_GRADLE_VERSION}.`);
  console.error(`Could not execute: ${gradleCommand}`);
  if (versionResult.error) console.error(versionResult.error.message);
  console.error('Install Gradle 9.6.0, or set KORAI_GRADLE_COMMAND to its executable.');
  process.exit(1);
}

const versionOutput = `${versionResult.stdout || ''}\n${versionResult.stderr || ''}`;
const match = versionOutput.match(/Gradle\s+(\d+\.\d+(?:\.\d+)?)/i);
if (!match || match[1] !== REQUIRED_GRADLE_VERSION) {
  console.error(`Wrong Gradle version. KORAI requires exactly ${REQUIRED_GRADLE_VERSION}.`);
  console.error(match ? `Detected: ${match[1]}` : 'Could not detect the Gradle version.');
  process.exit(1);
}

const tasks = process.argv.slice(2);
if (tasks.length === 0) {
  console.error('Usage: node scripts/android-gradle.js <Gradle task> [<Gradle task> ...]');
  process.exit(2);
}

console.log(`Using Gradle ${REQUIRED_GRADLE_VERSION} (pinned KORAI Android toolchain).`);
const buildResult = run(gradleCommand, ['-p', 'android', ...tasks], { stdio: 'inherit' });
if (buildResult.error) {
  console.error(buildResult.error.message);
  process.exit(1);
}
process.exit(buildResult.status ?? 1);
