import "dotenv/config";
import { connectDB, disconnect } from "./db";

(async () => {
  try {
    await connectDB().then();
    process.on("SIGINT", async () => {
      await disconnect();
    });
  } catch (error: any) {
    console.error(
      `Server initialization failed with the error ${error.toString()}`
    );
    throw error;
  }
})();
