import { describe, it, expect, beforeAll, afterAll, beforeEach } from 'vitest';
import { createUser, getUserByEmailAndPassword, getUserById } from '#db/queries/users';
import db from '#db/client';

describe('User Queries', () => {
  beforeAll(async () => {
    await db.connect();
  });

  afterAll(async () => {
    await db.end();
  });

  beforeEach(async () => {
    // Clean up test users before each test
    await db.query('DELETE FROM users WHERE email LIKE \'%test%\'');
  });

  it('should create a new user', async () => {
    const user = await createUser('John', 'Doe', 'john@test.com', 'password123');
    
    expect(user).toBeDefined();
    expect(user.first_name).toBe('John');
    expect(user.last_name).toBe('Doe');
    expect(user.email).toBe('john@test.com');
    expect(user.id).toBeDefined();
  });

  it('should get user by email and password', async () => {
    // First create a user
    await createUser('Jane', 'Smith', 'jane@test.com', 'password456');
    
    // Then try to retrieve it
    const user = await getUserByEmailAndPassword('jane@test.com', 'password456');
    
    expect(user).toBeDefined();
    expect(user.email).toBe('jane@test.com');
    expect(user.password).toBeUndefined(); // Password should not be returned
  });

  it('should return null for invalid credentials', async () => {
    const user = await getUserByEmailAndPassword('nonexistent@test.com', 'wrongpassword');
    expect(user).toBeNull();
  });
});
