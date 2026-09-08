const fs = require('node:fs');
const path = require('node:path');

const workspaceRoot = path.resolve(__dirname, '..');
const rootEnvPath = path.join(workspaceRoot, '.env');
const databaseEnvPath = path.join(workspaceRoot, 'database', '.env');

if (!fs.existsSync(rootEnvPath)) {
  process.exit(0);
}

if (fs.existsSync(databaseEnvPath)) {
  const target = fs.lstatSync(databaseEnvPath);

  if (!target.isSymbolicLink()) {
    throw new Error(
      'database/.env already exists. Remove it and run `pnpm prisma:env-link` to use the workspace root .env.',
    );
  }

  const linkedTarget = fs.realpathSync(databaseEnvPath);

  if (linkedTarget !== fs.realpathSync(rootEnvPath)) {
    throw new Error(
      'database/.env points somewhere other than the workspace root .env. Remove it and run `pnpm prisma:env-link`.',
    );
  }

  process.exit(0);
}

fs.symlinkSync(path.relative(path.dirname(databaseEnvPath), rootEnvPath), databaseEnvPath, 'file');
