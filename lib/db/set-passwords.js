const crypto = require('crypto');
const postgres = require('postgres');

const sql = postgres(process.env.DATABASE_URL, { max: 1 });

function hashPassword(password) {
  const salt = crypto.randomBytes(16).toString('hex');
  const hash = crypto.createHash('sha256').update(salt + password).digest('hex');
  return `${salt}:${hash}`;
}

async function main() {
  try {
    // Set admin password to 'admin123'
    const adminHash = hashPassword('admin123');
    await sql`UPDATE profiles SET password_hash = ${adminHash} WHERE email = 'admin@sembakositubondo.com'`;
    console.log('✅ Admin password set to: admin123');

    // Set password for all dummy customers (password: customer123)
    const customerHash = hashPassword('customer123');
    const result = await sql`UPDATE profiles SET password_hash = ${customerHash} WHERE role = 'customer' AND password_hash IS NULL`;
    console.log(`✅ Customer passwords set to: customer123 (${result.count} updated)`);

    // Verify
    const check = await sql`SELECT email, role, password_hash IS NOT NULL as has_password FROM profiles LIMIT 5`;
    console.log('\nVerification:');
    check.forEach(r => console.log(`  ${r.email} (${r.role}) - password: ${r.has_password ? 'YES' : 'NO'}`));
  } catch (e) {
    console.error('Error:', e.message);
  } finally {
    await sql.end();
  }
}

main();
