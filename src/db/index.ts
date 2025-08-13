import mongoose from "mongoose";
import { logger } from "../utils";

const connectDB = async () => {
  try {
    const connectionInstance = await mongoose.connect(
      `${process.env.MongoDB_URL}/${process.env.DB_Name}`
    );
    logger.info(
      `Database successfully connected!\nDB Host: ${connectionInstance.connection.host}`
    );
  } catch (error: any) {
    logger.error(`Database connection failed with the error: `, error);
    process.exit(1);
  }
};

const disconnect = async () => {
  try {
    await mongoose.disconnect();
    logger.info("Shutting down the server from ctrl + c");
    process.exit();
  } catch (error: any) {
    logger.error(`Error shutting down the server: `, error);
  }
};

export { connectDB, disconnect };
