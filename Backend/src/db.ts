import mongoose from "mongoose";
import dotenv from "dotenv";
dotenv.config();

mongoose.connect(process.env.MONGO_URL as string)
    .then(() => console.log("DB Connected"))
    .catch((err) => console.log("DB Connection Failed", err));

const Schema = mongoose.Schema;
const ObjectId = Schema.ObjectId;

const Content = new Schema({
    userId: {
        type: ObjectId,
        ref: 'users',
        required: true
    },
    type: {
        type: String,
        enum: ["Tweets", "Videos", "Documents", "Links"],
        required: true
    },
    heading: String,
    title: String,
    description: {
        type : String,
        required: false
    },
    link: {
        type: String,
        unique: true
    },
    tags: {
        type : String,
        required: false
    },
    date: {
        type : String,
        required: true
    }
})

interface IUser {
    username: string;
    password: string;
    email: string;
    shareId: string;
    isPublic: boolean
}

const User = new Schema<IUser>({
    username: {
        type: String,
        unique: true
    },
    password: String,
    email: {
        type: String,
        unique: true
    },
    shareId: {
        type: String,
        default: null
    },
    isPublic: {
        type: Boolean,
        default: false
    }
})



const ContentModel = mongoose.model('contents', Content);
const UserModel = mongoose.model<IUser>('users', User);

export { ContentModel, UserModel }