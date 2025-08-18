import express from "express";
import cors from "cors";
import authRoutes from "#routes/authRoutes";
import userRoutes from "#routes/userRoutes";
import classRoutes from "#routes/classRoutes";
import bookingRoutes from "#routes/bookingRoutes";
import getUserFromToken from "#middleware/getUserFromToken";
import handlePostgresErrors from "#middleware/handlePostgresErrors";

const app = express();

app.use(cors({ origin: process.env.CORS_ORIGIN ?? /localhost/ }));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(getUserFromToken);

app.get("/", (req, res) => res.send("Fitness Backend API"));

app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);
app.use("/api/classes", classRoutes);
app.use("/api/bookings", bookingRoutes);

app.use(handlePostgresErrors);
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).send("Sorry! Something went wrong.");
});

export default app;
