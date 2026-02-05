import mongoose, {Schema, Document} from "mongoose"; // document for ts

export interface Message extends Document{   
    content: string;
    createdAt: Date
}

const MessageSchema: Schema<Message> = new Schema({  // MesageSchema is of type Schema<Message> it could be normal string or bool
    content: {
        type: String,
        required: true
    },
    createdAt: {
        type: Date,
        required: true,
        default: Date.now
    }
})

export interface User extends Document {
    username: string;
    email: string;
    password: string;
    verifyCode: string;
    verifyCodeExpiry: Date;
    isVerified: boolean;
    isAcceptingMessage: boolean;
    messages: Message[]
}

const UserSchema: Schema<User> = new Schema({
    username: {
        type: String,
        required: [true, "Username is required"],
        trim: true,
        unique: true
    },
    email: {
        type: String,
        required: [true, "Email is required"],
        unique: true,
        match: [/.+\@.+\..+/, "please use a valid email address"]          // for validating email
    },
    password: {
        type: String,
        required: [true, "password is rquired"],
    },
    verifyCode: {
        type: String,
        required: [true, "verify code is rquired"],
    },
    verifyCodeExpiry: {
        type: Date,
        required: [true, "verify code expiry is rquired"],
    },
    isVerified: {
        type: Boolean,
        default: false
    },
    isAcceptingMessage: {
        type: Boolean,
        default: true
    },
    messages: [MessageSchema]
})

const UserModel = (mongoose.models.User as mongoose.Model<User>) || mongoose.model<User>("User", UserSchema) // nextjs does not know that my app is running first time or nth time coz in normal backend like express once you start server it won't stop but in next it continously occur

export default UserModel;