// Code server -> op welke poort luisteren hoe sluit ik mijn server correct af

import app from "./app.ts";

const PORT = 3000;

const server = app.listen(PORT, () => {
  console.log("Server is listening on port 3000");
});

const shutdown = () => {
  server.close(() => {
    process.exit(0);
  });
};

process.on("SIGTERM", shutdown);
process.on("SIGINT", shutdown);
