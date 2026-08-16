import mongoose, { Schema, Document, Model } from "mongoose";

export interface IOtpLog extends Document {
  email: string;
  otp: string;
  verified: boolean;
  token?: string;
  ip?: string;
  expiresAt: Date;
  createdAt: Date;
  updatedAt: Date;
}

const OtpLogSchema = new Schema<IOtpLog>(
  {
    email: {
      type: String,
      required: true,
      lowercase: true,
      trim: true,
      index: true,
    },
    otp: {
      type: String,
      required: true,
    },
    verified: {
      type: Boolean,
      default: false,
    },
    token: {
      type: String,
      default: null,
    },
    ip: {
      type: String,
      default: null,
    },
    expiresAt: {
      type: Date,
      required: true,
      index: { expires: "10m" },
    },
    createdAt: {
      type: Date,
      default: Date.now,
      index: true,
    },
  },
  {
    timestamps: true,
  }
);

export const OtpLog: Model<IOtpLog> =
  mongoose.models.OtpLog || mongoose.model<IOtpLog>("OtpLog", OtpLogSchema);
