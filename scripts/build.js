// Dummy build: copies src to dist and stamps build metadata.
const fs = require('fs');
const path = require('path');
const pkg = require('../package.json');
fs.mkdirSync('dist', { recursive: true });
fs.cpSync('src', 'dist/src', { recursive: true });
fs.writeFileSync(path.join('dist', 'build-info.json'), JSON.stringify({
  service: pkg.name,
  version: pkg.version,
  buildNumber: process.env.BUILD_NUMBER || 'local',
  gitCommit: process.env.GIT_COMMIT || 'unknown',
  gitBranch: process.env.GIT_BRANCH || 'unknown',
  builtAt: new Date().toISOString()
}, null, 2));
console.log('Build complete for ' + pkg.name);
