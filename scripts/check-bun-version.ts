const required = "1.3.1";
const current = Bun.version;
if (current !== required) {
  console.error(`[!] Bun version mismatch. Required ${required}, got ${current}.`);
  process.exit(1);
} else {
  console.log(`[ok] Bun ${current}`);
}
