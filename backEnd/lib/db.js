//db.js
import mongoose from "mongoose";

export const connectDB = async () => {
    try {
      const connect = await mongoose.connect(process.env.MONGO_URL);
        console.log(`Database is connected ${connect.connection.host}`);

    } catch (error) {
        console.log("Errore connecting to database", error);
        process.exit(1);//exit with failure
    }
};