import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  email: { type: String, required: true },
  password: { type: String, required: true }
});

const Bookschema = new mongoose.Schema({
  Mailname: { type: String, required: true },
  Firstname: { type: String, required: true },
  Lastname: { type: String, required: true },
  Email: { type: String, required: true },
  Phone: { type: String, required: true },
  StreetAddress: { type: String, required: true },
  PostalCode: { type: String, required: true },
  City: { type: String, required: true },
  Country: { type: String, required: true },
  Labels: { type: String, required: true }
});

export const User = mongoose.model("User", userSchema);
export const books = mongoose.model("book", Bookschema);