/**
 * Runs the Python data-pipeline unittest suite so `npm test` covers it.
 */
'use strict';

const { execFileSync } = require('child_process');
const path = require('path');

const root = path.resolve(__dirname, '..');
execFileSync('python3', ['-m', 'unittest', 'discover', '-s', 'tests/python', '-v'], {
  cwd: root,
  stdio: 'inherit'
});
