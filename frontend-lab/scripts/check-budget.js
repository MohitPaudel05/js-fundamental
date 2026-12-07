import fs from 'node:fs';
import path from 'node:path';

const BUDGET_KB = 250;
const ASSETS_DIR = path.resolve('dist/assets');

if (!fs.existsSync(ASSETS_DIR)) {
  console.error(`❌ Error: ${ASSETS_DIR} does not exist. Run build first.`);
  process.exit(1);
}

const files = fs.readdirSync(ASSETS_DIR);
const jsFiles = files.filter((file) => file.endsWith('.js'));

console.log(`\n🔍 Verifying bundle size budget (Max: ${BUDGET_KB} kB per JS chunk)...\n`);
let hasExceededBudget = false;

for (const file of jsFiles) {
  const filePath = path.join(ASSETS_DIR, file);
  const stats = fs.statSync(filePath);
  const sizeKb = Number((stats.size / 1024).toFixed(2));

  if (sizeKb > BUDGET_KB) {
    console.error(`❌ FAIL: ${file} is ${sizeKb} kB (exceeds ${BUDGET_KB} kB limit)`);
    hasExceededBudget = true;
  } else {
    console.log(`✅ PASS: ${file.padEnd(35)} ${sizeKb.toFixed(2).padStart(7)} kB`);
  }
}

if (hasExceededBudget) {
  console.error(`\n🚨 Budget check failed: One or more chunks exceed ${BUDGET_KB} kB.\n`);
  process.exit(1);
} else {
  console.log(`\n🎉 Success: All ${jsFiles.length} JS chunks are within the ${BUDGET_KB} kB budget!\n`);
  process.exit(0);
}
