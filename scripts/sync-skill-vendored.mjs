#!/usr/bin/env node
/**
 * Vendored files inside skills: single source of truth, checked copies.
 *
 * Some skills bundle copies of shared runtime modules and tools so each
 * skill folder is self-contained (ADR-041). The canonical sources stay at
 * the repository root (or in the owning skill); the copies are generated,
 * never hand-edited. Run with --write to refresh the copies, or --check
 * (default) to verify they are byte-identical to their sources.
 */
import { copyFileSync, existsSync, readFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');

const SHARED_CONSUMERS = [
    'docx-to-md', 'html-to-md', 'md-to-html', 'md-to-eml', 'md-to-txt',
    'md-to-word', 'setup-dependencies',
];
const SHARED_FILES = [
    'dependencies.cjs', 'html-screening.cjs', 'local-image-path.cjs',
    'markdown-preprocessor.cjs', 'mermaid-pipeline.cjs',
    'output-publication.cjs', 'process-command.cjs', 'runtime-status.cjs',
    'tool-runner.cjs', 'version-audit.cjs',
];

export const VENDORED = [
    ...SHARED_CONSUMERS.flatMap((skill) => SHARED_FILES.map((file) => ({
        source: `scripts/shared/${file}`,
        copy: `skills/${skill}/scripts/shared/${file}`,
    }))),
    { source: 'scripts/process-launch.mjs', copy: 'skills/setup-dependencies/scripts/process-launch.mjs' },
    { source: 'scripts/scaffold-platform.cjs', copy: 'skills/compile-brain/scripts/scaffold-platform.cjs' },
    { source: 'skills/compile-brain/scripts/check-links.cjs', copy: 'skills/meditation/scripts/check-links.cjs' },
];

export function vendoredDrift(root = ROOT) {
    const drift = [];
    for (const { source, copy } of VENDORED) {
        const sourcePath = join(root, source);
        const copyPath = join(root, copy);
        if (!existsSync(copyPath)) { drift.push(`${copy}: missing`); continue; }
        if (!readFileSync(copyPath).equals(readFileSync(sourcePath))) drift.push(`${copy}: differs from ${source}`);
    }
    return drift;
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
    const write = process.argv.includes('--write');
    if (write) {
        for (const { source, copy } of VENDORED) copyFileSync(join(ROOT, source), join(ROOT, copy));
        console.log(`Refreshed ${VENDORED.length} vendored copies.`);
    } else {
        const drift = vendoredDrift();
        if (drift.length) {
            console.error(`Vendored copies out of sync:\n${drift.map((line) => `  ${line}`).join('\n')}`);
            process.exitCode = 1;
        } else console.log(`All ${VENDORED.length} vendored copies match their sources.`);
    }
}
