import { NextRequest, NextResponse } from "next/server";
import { contactFormSchema } from "@/lib/schemas/forms";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    // Validate the data
    const validationResult = contactFormSchema.safeParse(body);

    if (!validationResult.success) {
      return NextResponse.json(
        {
          error: "Invalid form data",
          details: validationResult.error.flatten(),
        },
        { status: 400 }
      );
    }

    const data = validationResult.data;

    // TODO: Send email notification
    // Example using Resend, SendGrid, or Nodemailer:
    /*
    await sendEmail({
      to: process.env.CONTACT_EMAIL || 'info@albuslandscape.com',
      subject: `New Contact Form Submission - ${data.service}`,
      html: `
        <h2>New Contact Form Submission</h2>
        <p><strong>Name:</strong> ${data.name}</p>
        <p><strong>Email:</strong> ${data.email}</p>
        <p><strong>Phone:</strong> ${data.phone}</p>
        <p><strong>Service:</strong> ${data.service}</p>
        <p><strong>Message:</strong></p>
        <p>${data.message}</p>
      `,
    });
    */

    // TODO: Store in database (optional)
    /*
    await db.contactSubmissions.create({
      data: {
        ...data,
        submittedAt: new Date(),
      },
    });
    */

    // Log for development (remove in production)
    console.log("Contact form submission:", data);

    // Return success
    return NextResponse.json(
      {
        success: true,
        message: "Message received! We'll get back to you within 24 hours.",
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Contact form error:", error);
    return NextResponse.json(
      {
        error: "Failed to process contact form",
        message: "An unexpected error occurred. Please try again.",
      },
      { status: 500 }
    );
  }
}

// Handle OPTIONS for CORS if needed
export async function OPTIONS() {
  return NextResponse.json(
    {},
    {
      headers: {
        "Access-Control-Allow-Origin": "*",
        "Access-Control-Allow-Methods": "POST, OPTIONS",
        "Access-Control-Allow-Headers": "Content-Type",
      },
    }
  );
}
