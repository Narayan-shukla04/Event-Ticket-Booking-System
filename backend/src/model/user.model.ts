import mongoose from "mongoose";
import bcrypt, { compare } from "bcrypt";
import { promises } from "node:dns";

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    email: {
      type: String,
      required: true,
      trim: true,
      lowercase: true,
      unique: true,
    },
    dob: {
      type: Date,
      required: true,
    },
    password: {
      type: String,
      required: true,
      minlength: 8,
      maxlength: 15,
      select: false,
    },
    role: {
      type: String,
      enum: ["admin", "user"],
      default: "user",
    },
  },
  {
  timestamps: true,
  methods: {
    comparePass(candidatePass: string): Promise<boolean> {
      return bcrypt.compare(candidatePass, this.password);
    },
  },
},
);

userSchema.pre("save", async function () {
  if (!this.isModified("password")) return;
  this.password = await bcrypt.hash(this.password, 10);
});



const userModel = mongoose.model("users", userSchema);
export default userModel;