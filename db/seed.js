import db from "#db/client";
import { createUser } from "#db/queries/users.js";
import { createClass } from "#db/queries/classes.js";
import { createBooking } from "#db/queries/bookings.js";

await db.connect();
await seed();
await db.end();
console.log("🌱 Database seeded successfully!");

async function seed() {
  console.log("🧹 Clearing existing data...");
  
  // Clear existing data in correct order (due to foreign key constraints)
  await db.query("DELETE FROM bookings");
  await db.query("DELETE FROM classes");
  await db.query("DELETE FROM users");
  
  // Reset sequences
  await db.query("ALTER SEQUENCE users_id_seq RESTART WITH 1");
  await db.query("ALTER SEQUENCE classes_id_seq RESTART WITH 1");
  await db.query("ALTER SEQUENCE bookings_id_seq RESTART WITH 1");

  console.log("👥 Creating users...");
  
  // Create instructors
  const instructor1 = await createUser("Sarah", "Johnson", "sarah.johnson@fitnessstudio.com", "password123", "instructor");
  const instructor2 = await createUser("Mike", "Chen", "mike.chen@fitnessstudio.com", "password123", "instructor");
  const instructor3 = await createUser("Emma", "Rodriguez", "emma.rodriguez@fitnessstudio.com", "password123", "instructor");
  const instructor4 = await createUser("David", "Thompson", "david.thompson@fitnessstudio.com", "password123", "instructor");

  // Create admin
  const admin = await createUser("Admin", "User", "admin@fitnessstudio.com", "admin123", "admin");

  // Create members
  const member1 = await createUser("John", "Smith", "john.smith@email.com", "password123", "member");
  const member2 = await createUser("Lisa", "Brown", "lisa.brown@email.com", "password123", "member");
  const member3 = await createUser("Alex", "Wilson", "alex.wilson@email.com", "password123", "member");
  const member4 = await createUser("Maria", "Garcia", "maria.garcia@email.com", "password123", "member");
  const member5 = await createUser("Tom", "Davis", "tom.davis@email.com", "password123", "member");

  console.log("🏃‍♀️ Creating fitness classes...");

  // Get dates for the next two weeks
  const today = new Date();
  const tomorrow = new Date(today);
  tomorrow.setDate(today.getDate() + 1);
  
  const nextWeek = new Date(today);
  nextWeek.setDate(today.getDate() + 7);

  // Create various fitness classes
  const class1 = await createClass(
    "Morning Yoga Flow",
    "Start your day with a gentle yoga flow focusing on breath and movement. Perfect for all levels.",
    instructor1.id,
    new Date(tomorrow.getFullYear(), tomorrow.getMonth(), tomorrow.getDate(), 7, 0), // 7:00 AM tomorrow
    60, // 60 minutes
    20, // capacity
    25.00 // $25
  );

  const class2 = await createClass(
    "HIIT Bootcamp",
    "High-intensity interval training that will challenge your endurance and strength. Bring water!",
    instructor2.id,
    new Date(tomorrow.getFullYear(), tomorrow.getMonth(), tomorrow.getDate(), 18, 30), // 6:30 PM tomorrow
    45, // 45 minutes
    15, // capacity
    35.00 // $35
  );

  const class3 = await createClass(
    "Pilates Core Strength",
    "Focus on building core strength and stability through controlled movements and breathing.",
    instructor3.id,
    new Date(nextWeek.getFullYear(), nextWeek.getMonth(), nextWeek.getDate(), 9, 0), // 9:00 AM next week
    50, // 50 minutes
    12, // capacity
    30.00 // $30
  );

  const class4 = await createClass(
    "Zumba Dance Fitness",
    "Dance your way to fitness with this fun, high-energy Latin-inspired workout!",
    instructor1.id,
    new Date(nextWeek.getFullYear(), nextWeek.getMonth(), nextWeek.getDate(), 19, 0), // 7:00 PM next week
    60, // 60 minutes
    25, // capacity
    28.00 // $28
  );

  const class5 = await createClass(
    "Strength Training 101",
    "Learn proper form and technique for basic strength training exercises. Great for beginners.",
    instructor4.id,
    new Date(nextWeek.getFullYear(), nextWeek.getMonth(), nextWeek.getDate() + 1, 17, 0), // 5:00 PM next week + 1 day
    75, // 75 minutes
    10, // capacity
    40.00 // $40
  );

  const class6 = await createClass(
    "Meditation & Mindfulness",
    "Find inner peace and reduce stress through guided meditation and mindfulness practices.",
    instructor3.id,
    new Date(nextWeek.getFullYear(), nextWeek.getMonth(), nextWeek.getDate() + 2, 8, 0), // 8:00 AM next week + 2 days
    45, // 45 minutes
    20, // capacity
    20.00 // $20
  );

  const class7 = await createClass(
    "Kickboxing Cardio",
    "High-energy kickboxing workout that combines martial arts techniques with cardio training.",
    instructor2.id,
    new Date(nextWeek.getFullYear(), nextWeek.getMonth(), nextWeek.getDate() + 3, 18, 0), // 6:00 PM next week + 3 days
    60, // 60 minutes
    18, // capacity
    32.00 // $32
  );

  console.log("📅 Creating bookings...");

  // Create some bookings
  await createBooking(member1.id, class1.id, "confirmed");
  await createBooking(member2.id, class1.id, "confirmed");
  await createBooking(member3.id, class1.id, "confirmed");

  await createBooking(member1.id, class2.id, "confirmed");
  await createBooking(member4.id, class2.id, "confirmed");
  await createBooking(member5.id, class2.id, "pending");

  await createBooking(member2.id, class3.id, "confirmed");
  await createBooking(member3.id, class3.id, "confirmed");

  await createBooking(member1.id, class4.id, "confirmed");
  await createBooking(member2.id, class4.id, "confirmed");
  await createBooking(member4.id, class4.id, "pending");
  await createBooking(member5.id, class4.id, "confirmed");

  await createBooking(member3.id, class5.id, "confirmed");
  await createBooking(member5.id, class6.id, "confirmed");
  await createBooking(member1.id, class7.id, "pending");

  console.log("✅ Seed data created:");
  console.log(`   • ${4} instructors`);
  console.log(`   • ${1} admin`);
  console.log(`   • ${5} members`);
  console.log(`   • ${7} fitness classes`);
  console.log(`   • ${13} bookings`);
}


