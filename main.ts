import * as fs from 'fs';
import * as path from 'path';

// Funny because it anthropomorphizes a bug as an overconfident employee with a LinkedIn profile and a looming performance review.
const sentence =
  "I wrote a bug so confident it has its own LinkedIn profile and a performance review due next Friday.";

const targets = ['/output/entry.txt', './entry.txt'];
let written = false;

for (const target of targets) {
  try {
    fs.mkdirSync(path.dirname(target), { recursive: true });
    fs.writeFileSync(target, sentence, 'utf-8');
    console.log(`Terkirim ke ${target}`);
    written = true;
    break;
  } catch (err) {
    console.log(`Gagal ke ${target}: ${(err as Error).message}`);
  }
}

if (!written) {
  console.error('Gagal menulis ke semua lokasi target.');
  process.exit(1);
}
