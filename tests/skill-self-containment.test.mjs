import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { cpSync, mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { test } from 'node:test';
import { vendoredDrift } from '../scripts/sync-skill-vendored.mjs';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const read = (...parts) => readFileSync(join(ROOT, ...parts), 'utf8');

function skillScripts() {
    const found = [];
    const walk = (dir) => {
        for (const entry of readdirSync(dir, { withFileTypes: true })) {
            const full = join(dir, entry.name);
            if (entry.isDirectory()) walk(full);
            else if (/\.(cjs|mjs|js)$/.test(entry.name)) found.push(full);
        }
    };
    walk(join(ROOT, 'skills'));
    return found;
}

test('vendored copies inside skills match their canonical sources', () => {
    assert.deepEqual(vendoredDrift(ROOT), []);
});

test('no skill script loads code from the plugin root shared tree', () => {
    const offenders = [];
    for (const file of skillScripts()) {
        const text = readFileSync(file, 'utf8');
        if (text.includes('../../../scripts/')) offenders.push(`${file}: string path climbs to the plugin root`);
        if (/'\.\.'\s*,\s*'\.\.'\s*,\s*'\.\.'\s*,\s*'scripts'/.test(text)) offenders.push(`${file}: path.join climbs to the plugin root scripts tree`);
    }
    assert.deepEqual(offenders, []);
});

test('extracted skills resolve their shared modules inside the folder', (t) => {
    const temp = mkdtempSync(join(tmpdir(), 'one-self-contained-'));
    t.after(() => rmSync(temp, { recursive: true, force: true }));
    for (const skill of ['md-to-txt', 'md-to-word', 'setup-dependencies']) {
        const copy = join(temp, skill);
        cpSync(join(ROOT, 'skills', skill), copy, { recursive: true });
        const scriptsDir = join(copy, 'scripts');
        for (const entry of readdirSync(scriptsDir)) {
            if (!/\.(cjs|mjs)$/.test(entry)) continue;
            const text = readFileSync(join(scriptsDir, entry), 'utf8');
            execFileSync(process.execPath, ['--check', join(scriptsDir, entry)]);
            for (const match of text.matchAll(/path\.join\(__dirname, 'shared', '([^']+)'\)/g)) {
                assert.ok(readFileSync(join(scriptsDir, 'shared', match[1])), `${skill}/${entry} -> shared/${match[1]}`);
            }
            for (const match of text.matchAll(/'\.\/shared\/([^']+)'/g)) {
                assert.ok(readFileSync(join(scriptsDir, 'shared', match[1])), `${skill}/${entry} -> shared/${match[1]}`);
            }
        }
    }
    const meditation = join(temp, 'meditation');
    cpSync(join(ROOT, 'skills', 'meditation'), meditation, { recursive: true });
    const fixture = join(temp, 'fixture');
    execFileSync('mkdir', ['-p', fixture]);
    writeFileSync(join(fixture, 'a.md'), '# A\n\n[ok](other.md)\n');
    writeFileSync(join(fixture, 'other.md'), '# O\n');
    execFileSync(process.execPath, [join(meditation, 'scripts', 'check-links.cjs'), join(fixture, 'a.md')]);
});
