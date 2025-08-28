import { Schema, model, Document } from "mongoose";

export interface IEvent extends Document {
  title: string;
  description: string;
  startDate: Date;
  endDate: Date;
  location: string;
  imageUrl?: string;
  organizer: string;
  capacity?: number;
  registeredCount: number;
  price?: number;
  category: string;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const EventSchema = new Schema<IEvent>(
  {
    title: { type: String, required: true },
    description: { type: String, required: true },
    startDate: { type: Date, required: true },
    endDate: { type: Date, required: true },
    location: { type: String, required: true },
    imageUrl: { type: String },
    organizer: { type: String, required: true },
    capacity: { type: Number },
    registeredCount: { type: Number, default: 0 },
    price: { type: Number },
    category: { type: String, required: true },
    isActive: { type: Boolean, default: true }
  },
  {
    timestamps: true,
  }
);

export const Event = model<IEvent>("Event", EventSchema);
