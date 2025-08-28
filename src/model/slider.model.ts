import { Schema, model, Document } from "mongoose";

export interface ISlider extends Document {
  title: string;
  subtitle?: string;
  description?: string;
  imageUrl: string;
  buttonText?: string;
  buttonLink?: string;
  order: number;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const SliderSchema = new Schema<ISlider>(
  {
    title: { type: String, required: true },
    subtitle: { type: String },
    description: { type: String },
    imageUrl: { type: String, required: true },
    buttonText: { type: String },
    buttonLink: { type: String },
    order: { type: Number, required: true, default: 0 },
    isActive: { type: Boolean, default: true }
  },
  {
    timestamps: true,
  }
);

export const Slider = model<ISlider>("Slider", SliderSchema);
