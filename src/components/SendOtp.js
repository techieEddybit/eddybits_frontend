import { useState } from "react";

const SendOtp = ({ email, onOtpVerify }) => {
    const [otpSent, setOtpSent] = useState(false);
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState("");
    const [otp, setOtp] = useState("");

    const handleSendOtp = async () => {
        setLoading(true);
        try {
            const response = await fetch("/api/send-otp", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ email }),
            });
            if (response.ok) {
                setMessage(`OTP sent to ${email}`);
                setOtpSent(true);
            } 
        } catch (error) {
            console.error("🔴 Error sending OTP:", error);
            setMessage("Failed to send OTP");
        } finally {
            setLoading(false);
        }
    };

    const handleVerifyOtp = async () => {
        if (otp.trim().length === 6) {
            alert("Maintenance Date Successfully Updated!");
            onOtpVerify();
        } else {
            setMessage("Invalid OTP. Please enter a 6-digit code.");
        }
    };

    return (
        <div className="flex flex-col items-center justify-center p-4">
            <h5>Send OTP</h5>
            {!otpSent ? (
                <button
                    onClick={handleSendOtp}
                    className="mt-4 bg-blue-500 text-white font-bold py-2 px-6 rounded hover:bg-blue-700"
                    disabled={loading}
                >
                    {loading ? "Sending..." : "Send OTP"}
                </button>
            ) : (
                <div className="flex flex-col items-center w-full">
                    <input
                        type="text"
                        maxLength="6"
                        value={otp}
                        onChange={(e) => setOtp(e.target.value)}
                        className="mt-4 px-4 py-2 border rounded w-3/4 text-center"
                        placeholder="Enter OTP"
                    />
                    <button
                        onClick={handleVerifyOtp}
                        className="mt-4 bg-green-500 text-white font-bold py-2 px-6 rounded hover:bg-green-700"
                    >
                        Verify OTP
                    </button>
                </div>
            )}
            <p className="text-xs py-3">{message}</p>
        </div>
    );
};

export default SendOtp;