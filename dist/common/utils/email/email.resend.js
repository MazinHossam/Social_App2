"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.sendResendEmail = void 0;
const config_1 = require("../../../config/config");
const sendResendEmail = async ({ to, subject, html }) => {
    if (!config_1.RESEND_API_KEY) {
        throw new Error("RESEND_API_KEY is not configured");
    }
    if (!config_1.EMAIL_FROM) {
        throw new Error("EMAIL_FROM is not configured");
    }
    const response = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
            Authorization: `Bearer ${config_1.RESEND_API_KEY}`,
            "Content-Type": "application/json",
        },
        body: JSON.stringify({
            from: config_1.EMAIL_FROM,
            to: Array.isArray(to) ? to : [to],
            subject,
            html,
        }),
    });
    const payload = await response.json().catch(() => undefined);
    if (!response.ok) {
        console.error("RESEND EMAIL FAILED:", payload);
        throw new Error(`Resend could not send the email (HTTP ${response.status})`);
    }
    console.log("EMAIL SENT THROUGH RESEND:", payload);
    return payload;
};
exports.sendResendEmail = sendResendEmail;
