'use strict';

// TizenBrew Node service diagnostics. Read-only: no shell commands,
// filesystem writes, package installation, or privilege changes.
const os = require('os');
const safe = (fn) => { try { return fn(); } catch (_) { return null; } };

const report = {
  component: 'TV Root Inspector',
  runtime: process.version,
  platform: process.platform,
  architecture: process.arch,
  uid: typeof process.getuid === 'function' ? safe(() => process.getuid()) : null,
  gid: typeof process.getgid === 'function' ? safe(() => process.getgid()) : null,
  hostname: safe(() => os.hostname()),
  note: 'UID 0 means this Node service is root; browser JavaScript has a separate sandbox.'
};
console.log('[TV Root Inspector] ' + JSON.stringify(report));
