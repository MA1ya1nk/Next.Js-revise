import { Message } from "@/model/User"
export interface ApiResponse {
    success: boolean,
    message: string,
    isAcceptingMessage?: boolean  // not necessary to send always
    messages?: Array<Message>
}