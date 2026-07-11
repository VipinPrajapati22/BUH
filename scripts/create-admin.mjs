import bcrypt from "bcryptjs";

const [, , email, password] = process.argv;

if (!email || !password || password.length < 8) {
  console.error("Usage: node scripts/create-admin.mjs admin@example.com strong-password");
  process.exit(1);
}

const hash = await bcrypt.hash(password, 12);
console.log(JSON.stringify({ email, password_hash: hash }, null, 2));
