// Builds the admin console (admin-portal) into frontend/dist/admin so the live site serves it at /admin/.
// It never fails the student-site build: if this step breaks, the student site still deploys and the problem is logged.
// Everything this step prints is also saved to frontend/dist/admin-build-log.txt (no secrets: it is only build output), so a
// missing admin console can be diagnosed from the live site instead of from the hosting dashboard.
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const admin = path.join(root, 'admin-portal');
const distDir = path.join(root, 'frontend', 'dist');
const out = path.join(distDir, 'admin');
const logLines = [];
const log = (s) => { const t = String(s); logLines.push(t); process.stdout.write(t.endsWith('\n') ? t : t + '\n'); };
// Run a command, show its output as it finishes, and keep the tail of it in the log.
const run = (cmd, args, env = {}) => {
    log(`$ ${cmd} ${args.join(' ')}   (in admin-portal)`);
    const r = spawnSync(cmd, args, { cwd: admin, encoding: 'utf8', maxBuffer: 64 * 1024 * 1024, shell: process.platform === 'win32', env: { ...process.env, ...env } });
    const text = `${r.stdout || ''}${r.stderr || ''}`;
    log(text.split('\n').slice(-60).join('\n'));
    if (r.error) log(`spawn error: ${r.error.message}`);
    log(`exit status: ${r.status}${r.signal ? `, signal ${r.signal}` : ''}`);
    return r;
};

let ok = false;
try {
    log(`admin build started ${new Date().toISOString()}  node ${process.version}  platform ${process.platform}/${process.arch}  cwd ${process.cwd()}`);
    log(`admin-portal present: ${fs.existsSync(admin)}; node_modules present: ${fs.existsSync(path.join(admin, 'node_modules'))}; npm_config_prefix=${process.env.npm_config_prefix || ''}; NODE_ENV=${process.env.NODE_ENV || ''}`);
    // Always do a clean, complete install of the admin console's own packages (dev tools included), whatever the host does.
    const i = run('npm', ['ci', '--no-audit', '--no-fund', '--include=dev'], { NODE_ENV: 'development', npm_config_prefix: '', npm_config_production: 'false' });
    if (i.status !== 0) throw new Error('npm ci failed in admin-portal');
    const b = run('npx', ['--no-install', 'vite', 'build', '--base=/admin/', '--outDir', out, '--emptyOutDir'], { NODE_ENV: 'production', npm_config_prefix: '' });
    if (b.status !== 0) throw new Error('admin build failed');
    if (!fs.existsSync(path.join(out, 'index.html'))) throw new Error('admin build produced no index.html');
    ok = true;
    log(`Admin console built into ${out}`);
} catch (e) {
    log(`WARNING: admin console was not built: ${e.message}`);
} finally {
    try {
        fs.mkdirSync(distDir, { recursive: true });
        fs.writeFileSync(path.join(distDir, 'admin-build-log.txt'), `admin console build: ${ok ? 'OK' : 'FAILED'}\n\n${logLines.join('\n')}\n`);
    } catch { /* the log is only a convenience */ }
}
