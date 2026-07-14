import { Schema } from "mongoose";

export const phoneSchema = new Schema(
  {
    country: {
      type: String,
      required: true,
    },

    number: {
      type: String,
      required: true,
    },
  },
  {
    _id: false,
  },
);
