
import mongoose from 'mongoose';

let cached = globalThis.mongooseConnection;

if (!cached) {
  cached = globalThis.mongooseConnection = {
    conn: null,
    promise: null,
  };
}

export async function connectDB() {
  const uri = process.env.MONGODB_URI;

  if (!uri) {
    throw new Error('MONGODB_URI environment variable is missing.');
  }

  mongoose.set('strictQuery', true);

  if (mongoose.connection.readyState === 1) {
    return mongoose.connection;
  }

  if (cached.conn && mongoose.connection.readyState === 1) {
    return cached.conn;
  }

  if (!cached.promise) {
    cached.promise = mongoose.connect(uri, {
      serverSelectionTimeoutMS: 10000,
      bufferCommands: false,
    }).then((mongooseInstance) => mongooseInstance)
      .catch((error) => {
        cached.promise = null;
        throw error;
      });
  }

  try {
    cached.conn = await cached.promise;
    console.log(
      `[DB] MongoDB connected: ${cached.conn.connection.host}/${cached.conn.connection.name}`
    );

    return cached.conn;
  } catch (error) {
    console.error('[DB] Connection failed:', error.message);
    throw error;
  }
}

export function isDBConnected() {
  return mongoose.connection.readyState === 1;
}
