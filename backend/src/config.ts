import { config as dotenvConfig } from 'dotenv';
import type { Config } from './types/index.js';

// Load environment variables
dotenvConfig();

function requireEnv(key: string): string {
  const value = process.env[key];
  if (!value) {
    throw new Error(`Missing required environment variable: ${key}`);
  }
  return value;
}

export function loadConfig(): Config {
  return {
    woocommerce: {
      url: requireEnv('WOOCOMMERCE_URL'),
      consumerKey: requireEnv('WOOCOMMERCE_CONSUMER_KEY'),
      consumerSecret: requireEnv('WOOCOMMERCE_CONSUMER_SECRET'),
    },
    server: {
      port: parseInt(process.env.PORT || '3001', 10),
      nodeEnv: process.env.NODE_ENV || 'development',
    },
    cors: {
      origins: (process.env.CORS_ORIGINS || 'http://localhost:5173')
        .split(',')
        .map((origin) => origin.trim()),
    },
  };
}
