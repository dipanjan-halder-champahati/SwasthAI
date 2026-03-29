import mongoose from "mongoose";

const globalMongoose = globalThis;

if (!globalMongoose.__swasthaiMongoose) {
  globalMongoose.__swasthaiMongoose = {
    connection: null,
    promise: null,
  };
}

const cached = globalMongoose.__swasthaiMongoose;

function isFailFastEnabled() {
  return (
    process.env.MONGODB_REQUIRED === "true"
    || process.env.NODE_ENV === "production"
  );
}

export async function connectMongo() {
  if (cached.connection) {
    return cached.connection;
  }

  if (!process.env.MONGODB_URI) {
    const error = new Error("MONGODB_URI is not set");

    if (isFailFastEnabled()) {
      throw error;
    }

    console.warn(`MongoDB skipped: ${error.message}`);
    return null;
  }

  if (!cached.promise) {
    cached.promise = mongoose
      .connect(process.env.MONGODB_URI, {
        dbName: process.env.MONGODB_DB_NAME || undefined,
        serverSelectionTimeoutMS: 10000,
      })
      .then((connection) => {
        console.log(`MongoDB Connected: ${connection.connection.host}`);
        return connection;
      })
      .catch((error) => {
        cached.promise = null;
        cached.connection = null;
        throw error;
      });
  }

  try {
    cached.connection = await cached.promise;
    return cached.connection;
  } catch (error) {
    if (isFailFastEnabled()) {
      throw error;
    }

    console.error(`MongoDB Connection Error: ${error.message}`);
    console.warn(
      "MongoDB is unavailable. Authenticated features may not work until the database is connected.",
    );
    return null;
  }
}
