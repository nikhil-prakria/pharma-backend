import { Schema, model, Document } from "mongoose";

export interface IProduct extends Document {
    name: string;
    description: string;
    price: number;
    category: string;
    images: string[];
    features: string[];
    specifications: Record<string, any>;
    availability: boolean;
    rating: number;
    reviewCount: number;
    createdAt: Date;
    updatedAt: Date;
}

const ProductSchema = new Schema<IProduct>(
    {
        name: { type: String, required: true },
        description: { type: String, required: true },
        price: { type: Number, required: true },
        category: { type: String, required: true },
        images: [{ type: String, default: [] }],
        features: [{ type: String, default: [] }],
        specifications: { type: Schema.Types.Mixed, default: {} },
        availability: { type: Boolean, default: true },
        rating: { type: Number, default: 0, min: 0, max: 5 },
        reviewCount: { type: Number, default: 0 }
    },
    {
        timestamps: true,
    }
);

export const Product = model<IProduct>("Product", ProductSchema);
