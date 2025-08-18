import { describe, it, expect, beforeAll, afterAll, beforeEach } from 'vitest';
import request from 'supertest';
import app from '#app';
import db from '#db/client';
import { response } from 'express';

describe('API Endpoints', () => {
  let authToken;
  let userId;
  let classId;
  
  beforeAll(async () => {
    await db.connect();
  });

  afterAll(async () => {
    await db.end();
  });

  beforeEach(async () => {
    await db.query('DELETE FROM bookings WHERE id > 0');
    await db.query('DELETE FROM classes WHERE id > 0');
    await db.query('DELETE FROM users WHERE email LIKE \'%test%\'');
  })

  describe('GET /', () => {
    it('should return welcome message', async () => {
      const response = await request(app).get('/');
      
      expect(response.status).toBe(200);
      expect(response.text).toBe('Fitness Backend API');
    });
  });

  describe('Authentication', () => {
  describe('POST /api/auth/register', () => {
    it('should register a new user', async () => {
      const userData = {
        firstName: 'Test',
        lastName: 'User',
        email: 'test@example.com',
        password: 'password123'
      };

      const response = await request(app)
        .post('/api/auth/register')
        .send(userData);

      expect(response.status).toBe(201);
      expect(response.body.message).toBe('User registration successful');
      expect(response.body.token).toBeDefined();
      expect(response.body.user).toBeDefined();
      expect(response.body.user.email).toBe(userData.email);

      authToken = response.body.token;
      userId = response.body.userId;

    });

    it('should return error for duplicate email', async () => {
      const userData = {
        firstName: 'Test',
        lastName: 'User',
        email: 'duplicate@email.com',
        password: 'password123'
      };

      //registering the first user
      await request(app).post('/api/auth/register').send(userData);

      // trying to register with the same email
      const response = await request(app).post('/api/auth/register').send(userData);

      expect(response.status).toBe(400);
      expect(response.body.message).toBe('Email already exists');
    });

    it('should return error for missing fields', async () => {
      const response = await request(app)
        .post('/api/auth/register')
        .send({ email: 'incomplete@test.com' });

      expect(response.status).toBe(400);
    });
  });

   describe('POST /api/auth/login', () => {
    beforeEach(async () => {
//Registering a test user
      const userData ={
        firstName: 'Test',
        lastName: 'User',
        email:'login-test@example.com',
        password: 'password123'
      };

const registerResponse = await request(app).post('/api/auth/register').send(userData);

userId = registerResponse.body.userId;

    });
    it('should login with valid credentials', async () => {
      const loginData = {
        email: 'login-test@example.com',
        password: 'password123'
      };

      const response = await request(app).post('/api/auth/login').send(loginData);

      expect(response.status).toBe(200);
      expect(response.body.message).toBe('Login successful');
      expect(response.body.token).toBeDefined();
      expect(response.body.user).toBeDefined();

      authToken = response.body.token;

    });

    it('should return error for invalid credentials', async () => {
      const loginData = {
        email: 'login-test@example.com',
        password: 'Wrong Password'
      };

      const response = await request(app).post('/api/auth/login').send(loginData);

      expect(response.status).toBe(401);
      expect(response.body.message).toBe('Invalid email or password');
    });
   });
});

describe('Classes', () => {
  beforeEach(async () => {
    //Registering a test instructor with unique email
    const timestamp = Date.now();
    const instructorData = {
      firstName: 'Instructor',
      lastName: 'Test',
      email: `instructor-${timestamp}@example.com`,
      password: 'password123',
      role: 'instructor' 
    };

    const response = await request(app).post('/api/auth/register').send(instructorData);
    
    authToken = response.body.token;
    userId = response.body.userId;
  });

  describe('POST /api/classes', () => {
    it('should create a new class with a valid date', async () => {
      const classData = {
        name: 'Test Yoga Class',
        description: 'A relaxing yoga session',
        instructorId: userId,
        dateTime: '2025-08-20T10:00:00Z',
        duration: 60,
        capacity: 20,
        price: 25.00
      }; 

      const response = await request(app).post('/api/classes').set('Authorization', `Bearer ${authToken}`).send(classData);

      expect(response.status).toBe(201);
      expect(response.body.message).toBe('Class created successfully');
      expect(response.body.class).toBeDefined();
      expect(response.body.class.name).toBe(classData.name);

      classId = response.body.class.id;

    });

    it('should require authentication', async () => {
      const classData = {
        name: 'Test Class',
        instructorId: userId,
        dateTime: '2025-08-20T10:00:00Z',
        duration: 60,
        capacity: 20,
        price: 25.00
      };

      const response = await request(app).post('/api/classes').send(classData);

      expect(response.status).toBe(401);

    })
  });

  describe('GET /api/classes', () => {
    it('should return all classes', async () => {
      const response = await request(app).get('/api/classes');

      expect(response.status).toBe(200);
      expect(Array.isArray(response.body)).toBe(true);
    });
  });
});

describe('Bookings', () => {
  beforeEach(async () => {
// creating a test user and an instructor with unique emails
const timestamp = Date.now();
const userData = { 
  firstName: 'Member',
  lastName: 'Test',
  email: `member-${timestamp}@example.com`,
  password: 'password123',
  role: 'member'
};

const instructorData = {
  firstName: 'Instructor',
  lastName: "Test",
  email: `instructor2-${timestamp}@example.com`,
  password: 'password123',
  role: 'instructor'
};

const userResponse = await request(app).post('/api/auth/register').send(userData);

const instructorResponse = await request(app).post('/api/auth/register').send(instructorData);

authToken = userResponse.body.token;
userId = userResponse.body.userId;

//creating a test class
const classData = {
  name: 'Test Class for Booking',
  instructorId: instructorResponse.body.userId,
  dateTime: '2025-08-20T10:00:00Z',
  duration: 60,
  capacity: 20,
  price: 25.00
};

const classResponse = await request(app).post('/api/classes').set('Authorization', `Bearer ${instructorResponse.body.token}`).send(classData);

classId = classResponse.body.class.id;
  });

describe('POST /api/bookings', () => {
  it('should create a new booking', async () => {
    const bookingData = {
      userId: userId,
      classId: classId
    };

    const response = await request(app).post('/api/bookings').set('Authorization', `Bearer ${authToken}`).send(bookingData);

    expect(response.status).toBe(201);
    expect(response.body.message).toBe('Class booked successfully');
    expect(response.body.booking).toBeDefined();
  });
  it('should prevent duplicate bookings', async () => {
    const bookingData = {
      userId: userId,
      classId: classId
    };

    //Creating the first Booking
    await request(app).post('/api/bookings').set('Authorization', `Bearer ${authToken}`).send(bookingData);

    // Trying to create the same booking again
    const response = await request(app).post('/api/bookings').set('Authorization', `Bearer ${authToken}`).send(bookingData);

    expect(response.status).toBe(400);
    expect(response.body.message).toBe('User already booked this class');
  });

it('should require authentication', async () => {
  const bookingData = {
    userId: userId,
    classId: classId
  };

  const response = await request(app).post('/api/bookings').send(bookingData);

  expect(response.status).toBe(401);
});
});
});
});