import db from "#db/client";

console.log('Attempting database connection...');

try {
    await db.connect();
    console.log('✅ Database connected successfully');
    await db.end();
} catch (error) {
    console.error('❌ Database connection failed:', error.message);
}
