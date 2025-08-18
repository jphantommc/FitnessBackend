import app from "#app";
import db from "#db/client";

const PORT = process.env.PORT ?? 3000;

// Connect to database and start server
async function startServer() {
    try {
        await db.connect();
        console.log('Database connected successfully');
        
        // Handle database errors
        db.on('error', (err) => {
            console.error('Database error:', err);
        });
        
        const server = app.listen(PORT, () => {
            console.log(`Fitness Backend listening on port ${PORT}...`);
            console.log(`Server running at http://localhost:${PORT}`);
        });
        
        // Keep the process alive
        server.on('error', (err) => {
            console.error('Server error:', err);
        });
        
        // Graceful shutdown
        process.on('SIGTERM', () => {
            console.log('SIGTERM received, shutting down gracefully');
            server.close(() => {
                db.end();
                process.exit(0);
            });
        });
        
        process.on('SIGINT', () => {
            console.log('SIGINT received, shutting down gracefully');
            server.close(() => {
                db.end();
                process.exit(0);
            });
        });
        
    } catch (error) {
        console.error('Server startup failed:', error);
        process.exit(1);
    }
}

startServer();
