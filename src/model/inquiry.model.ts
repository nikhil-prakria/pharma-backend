import { Schema, model, Document } from "mongoose";

export interface IInquiry extends Document {
  name: string;
  email: string;
  phone?: string;
  subject: string;
  message: string;
  status: 'pending' | 'read' | 'replied' | 'closed';
  createdAt: Date;
  updatedAt: Date;
}

const InquirySchema = new Schema<IInquiry>(
  {
    name: { type: String, required: true },
    email: { type: String, required: true },
    phone: { type: String },
    subject: { type: String, required: true },
    message: { type: String, required: true },
    status: { 
      type: String, 
      enum: ['pending', 'read', 'replied', 'closed'], 
      default: 'pending' 
    }
  },
  {
    timestamps: true,
  }
);

export const Inquiry = model<IInquiry>("Inquiry", InquirySchema);
