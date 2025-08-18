import jwt from 'jsonwebtoken';
import { getUserById } from '#db/queries/users';

// Attaches the user to the request if a valid token is provided 
export default async function getUserFromToken(req, res, next) {
  const authorization = req.get("authorization");
  if (!authorization || !authorization.startsWith("Bearer ")) return next();

  const token = authorization.split(" ")[1];
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const user = await getUserById(decoded.userid);
    req.user = user;
    next();
  } catch (e) {
    console.error("JWT Error:", e.message);
    // Don't reject the request here - let requireUser middleware handle it
    // This allows routes that don't require auth to work even with bad tokens
    next();
  }
}
