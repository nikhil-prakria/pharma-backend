import mongoose, { Schema, Document } from 'mongoose';

export interface IFaq extends Document {
  question: string;
  answer: string;
  createdAt: Date;
  updatedAt: Date;
}

const FaqSchema: Schema = new Schema<IFaq>(
  {
    question: { type: String, required: true },
    answer: { type: String, required: true }
  },
  { timestamps: { createdAt: 'created_at', updatedAt: 'updated_at' } }
);

export default mongoose.model<IFaq>('Faq', FaqSchema);
