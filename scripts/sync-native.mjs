import { spawnSync } from 'node:child_process';
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { hasSubscriptionProduct, nativeBuildEnv } from './native-build-env.mjs';

const npmCli = process.env.npm_execpath;
if (!npmCli) throw new Error('Pokreni native sync kroz npm run cap:sync.');

const env = nativeBuildEnv();

function runNpm(args) {
  const result = spawnSync(process.execPath, [npmCli, ...args], { env, stdio: 'inherit' });
  if (result.error) throw result.error;
  if (result.status !== 0) throw new Error(`Native build korak nije uspeo: npm ${args.join(' ')}`);
}

runNpm(['run', 'build']);

const assetsDir = join(process.cwd(), 'dist', 'assets');
const bundles = readdirSync(assetsDir)
  .filter((name) => name.endsWith('.js'))
  .map((name) => readFileSync(join(assetsDir, name), 'utf8'));
if (!hasSubscriptionProduct(bundles)) {
  throw new Error('Native paket nema ID pretplate; Capacitor sync je zaustavljen.');
}

runNpm(['exec', '--no', '--', 'cap', 'sync']);
