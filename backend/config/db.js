import mongoose from "mongoose";

const connectDB = async () => {
  try {
    // Get MongoDB URI from the environment variable
    const uri = process.env.DATA_URI;

    // Log the URI to ensure it's correct
    console.log(`Connecting to MongoDB at ${uri}`);

    // Connect to MongoDB
    await mongoose.connect(uri, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });

    console.log("MongoDB connected successfully");
  } catch (error) {
    console.error(`Error: ${error.message}`);
    process.exit(1); // Exit the process if DB connection fails
  }
};

export default connectDB;
