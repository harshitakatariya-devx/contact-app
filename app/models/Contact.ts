import mongoose, { Schema, model, models } from "mongoose";

export interface IContact {
    _id?: mongoose.Types.ObjectId;
    name: string;
    email?: string;
    phone_no: string;
    address?: string;
    photo_url?: string;
    age?: number;
    userId: mongoose.Types.ObjectId;
    createdAt?: Date;
    updatedAt?: Date;
}

const ContactSchema = new Schema<IContact>(
    {
        name: {
            type: String,
            required: true,
            trim: true
        },
        email: {
            type: String,
            lowercase: true
        },
        phone_no: {
            type: String,
            required: true
        },
        address: {
            type: String
        },
        photo_url: {
            type: String
        },
        age: {
            type: Number
        },
        userId: {
            type: Schema.Types.ObjectId,
            ref: "User",
            required: true,
            index: true
        }
    },
    {
        timestamps: true
    }
);

export const Contact = models.Contact || model<IContact>("Contact", ContactSchema);
