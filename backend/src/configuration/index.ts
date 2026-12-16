export default () => ({
  environment: process.env.NODE_ENV || 'localhost',
  port: parseInt(process.env.PORT || '80', 10),
  database: {
    host: process.env.DB_HOST,
    port: parseInt(process.env.DB_PORT || '3306', 10),
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    dbName: process.env.DB_NAME,
    debug: false, //process.env.NODE_ENV !== "production",
  },
});
