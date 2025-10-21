import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "User Name is required"],
      trim: true,
      minLength: 2,
      maxLength: 30,
    },
    email: {
      type: String,
      required: [true, "User Email is required"],
      trim: true,
      lowercase: true,
      minLength: 2,
      maxLength: 50, // ممكن تزيده شوية احتياطي
      match: [
        /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,6}$/,
        "Please fill a valid email address",
      ],
    },
    password: {
      type: String,
      required: [true, "User Password is required"],
      trim: true,
      minLength: 6,
      // ❌ لا تضع maxLength هنا لأنها مش
    },
  },
  { timestamps: true }
);

const User = mongoose.model("User", userSchema);

export default User;
