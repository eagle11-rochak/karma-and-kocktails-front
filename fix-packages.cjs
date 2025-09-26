const fs = require('fs');

const path = 'package.json';
if (!fs.existsSync(path)) {
  console.error('package.json not found.');
  process.exit(1);
}

const pkg = JSON.parse(fs.readFileSync(path, 'utf8'));

// 1) Fix the package name
if (typeof pkg.name !== 'string' || !pkg.name.trim()) pkg.name = 'app';
pkg.name = pkg.name
  .toLowerCase()
  .replace(/[^a-z0-9\-_.]/g, '-')
  .replace(/^-+/, '').replace(/-+$/, '');
if (!pkg.name) pkg.name = 'app';

function normalizeDeps(map) {
  if (!map) return map;
  const out = {};
  for (const [rawKey, rawVal] of Object.entries(map)) {
    let key = rawKey;
    let val = String(rawVal || '').trim();

    // Move prefixes out of keys
    if (key.includes(':')) {
      const [, rest] = key.split(':', 2);
      key = rest || key;
    }
    // Strip prefixes from values
    val = val.replace(/^(npm:|jsr:)/, '');

    // Sanitize key
    key = key.replace(/\s+/g, '').replace(/[^@/a-zA-Z0-9._\-]/g, '');

    out[key] = val || '*';
  }
  return out;
}

pkg.dependencies = normalizeDeps(pkg.dependencies);
pkg.devDependencies = normalizeDeps(pkg.devDependencies);
pkg.optionalDependencies = normalizeDeps(pkg.optionalDependencies);
pkg.peerDependencies = normalizeDeps(pkg.peerDependencies);

// Give sensible defaults if versions were "*"
function coerce(p, name, fallback) {
  for (const b of ['dependencies','devDependencies']) {
    if (p[b] && p[b][name] === '*') p[b][name] = fallback;
  }
}
coerce(pkg, 'hono', '^4');
coerce(pkg, '@supabase/supabase-js', '^2');

fs.writeFileSync(path, JSON.stringify(pkg, null, 2) + '\n', 'utf8');
console.log('package.json normalized ✓');
