import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

// In-memory rate limiter: max 5 requests per 10 minutes per IP
const rateLimitMap = new Map<string, { count: number; firstRequestTime: number }>();
const RATE_LIMIT_WINDOW = 10 * 60 * 1000; // 10 minutes
const MAX_REQUESTS = 5;

function checkRateLimit(ip: string): boolean {
    const now = Date.now();
    const clientData = rateLimitMap.get(ip);

    if (!clientData) {
        rateLimitMap.set(ip, { count: 1, firstRequestTime: now });
        return true;
    }

    if (now - clientData.firstRequestTime > RATE_LIMIT_WINDOW) {
        rateLimitMap.set(ip, { count: 1, firstRequestTime: now });
        return true;
    }

    if (clientData.count >= MAX_REQUESTS) {
        return false;
    }

    clientData.count += 1;
    return true;
}

export async function POST(request: Request) {
    try {
        // Rate limiting by client IP
        const clientIp = request.headers.get("x-forwarded-for") || request.headers.get("x-real-ip") || "unknown-ip";
        if (!checkRateLimit(clientIp)) {
            return NextResponse.json(
                { error: "Too many requests. Please wait a few minutes before trying again." },
                { status: 429 }
            );
        }

        const body = await request.json();
        const { name, email, subject, message, timestamp, honeypot } = body;

        // Anti-spam honeypot detection
        if (honeypot && honeypot.trim() !== "") {
            return NextResponse.json({ success: true, message: "Message received." });
        }

        // Backend Validation
        if (!name || typeof name !== "string" || name.trim().length < 2) {
            return NextResponse.json(
                { error: "Please provide a valid name (at least 2 characters)." },
                { status: 400 }
            );
        }

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!email || typeof email !== "string" || !emailRegex.test(email.trim())) {
            return NextResponse.json(
                { error: "Please provide a valid email address." },
                { status: 400 }
            );
        }

        if (!subject || typeof subject !== "string" || subject.trim().length < 2) {
            return NextResponse.json(
                { error: "Please provide a valid subject." },
                { status: 400 }
            );
        }

        if (!message || typeof message !== "string" || message.trim().length < 5) {
            return NextResponse.json(
                { error: "Message must be at least 5 characters long." },
                { status: 400 }
            );
        }

        const cleanName = name.trim().slice(0, 100);
        const cleanEmail = email.trim().slice(0, 100);
        const cleanSubject = subject.trim().slice(0, 150);
        const cleanMessage = message.trim().slice(0, 3000);
        const formattedTimestamp = timestamp || new Date().toISOString();

        // 1. Check for Web3Forms API Key
        const web3FormsKey = process.env.WEB3FORMS_ACCESS_KEY;
        if (web3FormsKey) {
            const web3Res = await fetch("https://api.web3forms.com/submit", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    access_key: web3FormsKey,
                    name: cleanName,
                    email: cleanEmail,
                    subject: `[Portfolio Inquiry] ${cleanSubject}`,
                    message: cleanMessage,
                    from_name: cleanName,
                    replyto: cleanEmail,
                    timestamp: formattedTimestamp,
                }),
            });
            const web3Data = await web3Res.json();
            if (web3Data.success) {
                return NextResponse.json({
                    success: true,
                    message: "Your message has been sent successfully!",
                });
            }
        }

        // 2. Check for Formspree Key
        const formspreeKey = process.env.FORMSPREE_KEY;
        if (formspreeKey) {
            const fsRes = await fetch(`https://formspree.io/f/${formspreeKey}`, {
                method: "POST",
                headers: { "Content-Type": "application/json", "Accept": "application/json" },
                body: JSON.stringify({
                    name: cleanName,
                    email: cleanEmail,
                    subject: cleanSubject,
                    message: cleanMessage,
                    timestamp: formattedTimestamp,
                }),
            });
            if (fsRes.ok) {
                return NextResponse.json({
                    success: true,
                    message: "Your message has been sent successfully!",
                });
            }
        }

        // 3. Check for SMTP Server Configuration
        const recipientEmail = process.env.CONTACT_EMAIL_TO || "akurathileelavenkatesh@gmail.com";
        const smtpHost = process.env.SMTP_HOST;
        const smtpPort = process.env.SMTP_PORT ? parseInt(process.env.SMTP_PORT, 10) : 587;
        const smtpUser = process.env.SMTP_USER || process.env.EMAIL_USER;
        const smtpPass = process.env.SMTP_PASS || process.env.EMAIL_PASS;

        const emailHtmlContent = `
        <!DOCTYPE html>
        <html>
        <head>
            <meta charset="utf-8">
            <title>New Portfolio Message</title>
        </head>
        <body style="font-family: Arial, sans-serif; background-color: #0d0d15; color: #e0e0e0; padding: 24px; margin: 0;">
            <div style="max-width: 600px; margin: 0 auto; background: #161626; border-radius: 12px; border: 1px solid #2a2a44; overflow: hidden;">
                <div style="background: linear-gradient(90deg, #00ffff, #b026ff); padding: 18px 24px; color: #000; font-weight: bold; font-size: 18px;">
                    New Portfolio Contact Message
                </div>
                <div style="padding: 24px;">
                    <p style="margin-bottom: 12px;"><strong style="color: #00ffff;">From:</strong> ${cleanName} &lt;${cleanEmail}&gt;</p>
                    <p style="margin-bottom: 12px;"><strong style="color: #00ffff;">Subject:</strong> ${cleanSubject}</p>
                    <p style="margin-bottom: 20px;"><strong style="color: #00ffff;">Timestamp:</strong> ${formattedTimestamp}</p>
                    <div style="background: #0d0d18; border-left: 4px solid #b026ff; padding: 16px; border-radius: 6px; white-space: pre-wrap; line-height: 1.6; color: #ffffff;">
                        ${cleanMessage}
                    </div>
                </div>
                <div style="background: #0e0e1a; padding: 14px 24px; font-size: 12px; color: #8888aa; border-top: 1px solid #222238;">
                    Sent directly via Leelavenkatesh Akurathi Portfolio Contact Form
                </div>
            </div>
        </body>
        </html>
        `;

        const plainTextContent = `New Portfolio Contact Submission:
Name: ${cleanName}
Email: ${cleanEmail}
Subject: ${cleanSubject}
Timestamp: ${formattedTimestamp}

Message:
${cleanMessage}
`;

        if (smtpHost && smtpUser && smtpPass) {
            const transporter = nodemailer.createTransport({
                host: smtpHost,
                port: smtpPort,
                secure: smtpPort === 465,
                auth: {
                    user: smtpUser,
                    pass: smtpPass,
                },
            });

            await transporter.sendMail({
                from: `"${cleanName} via Portfolio" <${smtpUser}>`,
                to: recipientEmail,
                replyTo: cleanEmail,
                subject: `[Portfolio Inquiry] ${cleanSubject} - from ${cleanName}`,
                text: plainTextContent,
                html: emailHtmlContent,
            });

            return NextResponse.json({
                success: true,
                message: "Your message has been sent successfully!",
            });
        } else {
            // Development fallback mode when SMTP env vars are not configured
            console.log("=== NEW PORTFOLIO CONTACT SUBMISSION ===");
            console.log(`Timestamp: ${formattedTimestamp}`);
            console.log(`From: ${cleanName} (${cleanEmail})`);
            console.log(`Subject: ${cleanSubject}`);
            console.log(`Message: ${cleanMessage}`);
            console.log("Recipient:", recipientEmail);
            console.log("=========================================");

            return NextResponse.json({
                success: true,
                message: "Message received successfully! (Logged in development server)",
                mode: "dev-logged",
            });
        }
    } catch (err: unknown) {
        console.error("Error processing contact form submission:", err);
        return NextResponse.json(
            { error: "An unexpected error occurred while sending your message. Please try again later." },
            { status: 500 }
        );
    }
}
