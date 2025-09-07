import 'dotenv/config';

export const env = {
  port: process.env.PORT || 4000,
  mongo: process.env.MONGO_URI,
  jwtSecret: process.env.JWT_SECRET,
  jwtExpires: process.env.JWT_EXPIRES || '7d',
  corsOrigin: process.env.CORS_ORIGIN || '*',
  seedEmail: process.env.SEED_OPERATOR_EMAIL,
  seedPassword: process.env.SEED_OPERATOR_PASSWORD
};
