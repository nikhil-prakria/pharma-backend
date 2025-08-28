import { Schema, model, Document } from "mongoose";

export interface IBlog extends Document {
  title: string;
  content: string;
  author: string;
  coverImageUrl: string;
  tags?: string[];
  createdAt: Date;
  updatedAt: Date;
}

const BlogSchema = new Schema<IBlog>(
  {
    title: { type: String, required: true },
    author: { type: String, required: true },
    content: { type: String },
    coverImageUrl: { type: String },
    tags: [{ type: String, default: [] }],
  },
  {
    timestamps: true,
  }
);

export const Blog = model<IBlog>("Blog", BlogSchema);
