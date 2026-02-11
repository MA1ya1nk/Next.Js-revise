import { resend } from "@/lib/resend";
import VerificationEmail from "../../emails/VerificationEmail";
import { ApiResponse } from "@/types/ApiResponse";

export async function sendVerificationEmail(
   email: string,
   username: string,
   verifyCode: string
): Promise<ApiResponse>{
    try {
        const { data, error } = await resend.emails.send({
        from: 'onboarding@resend.dev',
        to: email,
        subject: 'Anonymous message | verification code',
        react: VerificationEmail({username, otp: verifyCode}),
        });
        return {success: true, message: 'verification email send sucessfully'}
    } catch (emailError) {
        console.error("Error sending verifiction email", emailError)
        return {success: false, message: 'Failed to send verification email'}

    }
}