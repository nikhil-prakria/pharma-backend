import { Schema, model, Document } from "mongoose";

export interface ITestimonial extends Document {
  name: string;
  position?: string;
  company?: string;
  content: string;
  rating: number;
  imageUrl?: string;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const TestimonialSchema = new Schema<ITestimonial>(
  {
    name: { type: String, required: true },
    position: { type: String },
    company: { type: String },
    content: { type: String, required: true },
    rating: { type: Number, required: true, min: 1, max: 5 },
    imageUrl: { type: String },
    isActive: { type: Boolean, default: true }
  },
  {
    timestamps: true,
  }
);

export const Testimonial = model<ITestimonial>("Testimonial", TestimonialSchema);
