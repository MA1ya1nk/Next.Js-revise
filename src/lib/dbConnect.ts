import mongoose from "mongoose";

type ConnectionObject = {  // checking the type of data fetching from db connection
    isConnected?: number
}

const connection: ConnectionObject = {}

async function dbConnect(): Promise<void> {
    if(connection.isConnected){
        console.log("database already connected")
        return ;
    }

    // database not connected
    try {
        const db = await mongoose.connect(process.env.MONGODB_URI || '')        
        connection.isConnected = db.connections[0].readyState

        console.log("Database connected successfully")
    } catch (error) {
        console.log("database connection failed", error)
        process.exit(1)
        
    }
}

export default dbConnect;