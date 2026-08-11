const { testDatabaseConnection } = require("./config/database");

testDatabaseConnection()
  .then(() => {
    console.log("Database test successful.");
    process.exit(0);
  })
  .catch((error) => {
    console.error("Database test failed:", error.message);
    process.exit(1);
  });