import mongoose, { Schema, Document } from 'mongoose';

export interface IProduct extends Document {
    name: string;
    slug: string
    description: string
    sku: { type: String, unique: true, sparse: true },
    stock: { type: Number, default: 0 },
    images: [{ type: String }],
    tags: [{ type: String, index: true }],
    isActive: { type: Boolean, default: true },
}

const FaqSchema: Schema = new Schema<IProduct>(
    {
        name: { type: String, required: true, trim: true },
        slug: { type: String, required: true, unique: true, lowercase: true, index: true },
        description: { type: String },
        sku: { type: String, unique: true, sparse: true },
        stock: { type: Number, default: 0 },
        images: [{ type: String }],
        tags: [{ type: String, index: true }],
        isActive: { type: Boolean, default: true },
    },
    { timestamps: { createdAt: 'created_at', updatedAt: 'updated_at' } }
);

export default mongoose.model<IProduct>('Faq', FaqSchema);
