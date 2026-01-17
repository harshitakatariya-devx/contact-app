import mongoose from "mongoose";
const { Schema, model, models } = mongoose;

export interface IUser {
    name: string;
    email: string;
    password: string;
    phone_no: string;
    photo_url?: string;
    age?: number;
    role: 'member' | 'admin';
}

const userSchema = new Schema<IUser>({
    name: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique: true,
        lowercase: true
    },
    password: {
        type: String,
        required: true,
        select: false
    },
    phone_no: { 
        type: String, 
        required: true 
    },
    photo_url: { 
        type: String 
    },
    age: { 
        type: Number 
    },
    role: { 
        type: String, 
        enum: ['member', 'admin'], 
        default: 'member' 
    }
}, {
    timestamps: true
})

export const User = models.User || model<IUser>('User', userSchema);