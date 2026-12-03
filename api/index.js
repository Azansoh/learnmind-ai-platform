import app from "../server/app.js";

// The middleware in server/app.js awaits connectDB() on every DB-backed
// route, so no connection call is needed in this entrypoint.
export default app;
