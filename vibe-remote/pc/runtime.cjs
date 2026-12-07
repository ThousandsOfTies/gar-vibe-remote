// Each dependency lock gets a stable directory; running native serial addons
// must not be removed by another process preparing the same Product.
const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto');
module.exports = function runtimeDirectory(root) {
  const lock = path.join(root, 'config/connection-node/package-lock.json');
  const generation = crypto.createHash('sha256').update(fs.readFileSync(lock)).digest('hex').slice(0,16);
  return path.join(root, '.gar/connection-node', generation);
};
