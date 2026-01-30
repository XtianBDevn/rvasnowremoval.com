import { NextRequest, NextResponse } from "next/server";
import { quoteRequestSchema } from "@/lib/schemas/forms";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    // Validate the data
    const validationResult = quoteRequestSchema.safeParse(body);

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

    // Format services array for email
    const servicesFormatted = data.services.join(", ");

    // TODO: Send email notification with quote details
    // Example using Resend, SendGrid, or Nodemailer:
    /*
    await sendEmail({
      to: process.env.CONTACT_EMAIL || 'albusjohn23@gmail.com',
      subject: `New Quote Request - ${data.name}`,
      html: `
        <h2>New Quote Request</h2>

        <h3>Contact Information</h3>
        <p><strong>Name:</strong> ${data.name}</p>
        <p><strong>Email:</strong> ${data.email}</p>
        <p><strong>Phone:</strong> ${data.phone}</p>
        <p><strong>Preferred Contact:</strong> ${data.preferredContact}</p>

        <h3>Property Details</h3>
        <p><strong>Address:</strong> ${data.propertyAddress}</p>
        <p><strong>Property Type:</strong> ${data.propertyType}</p>
        <p><strong>Urgency:</strong> ${data.urgency}</p>

        <h3>Services Requested</h3>
        <p>${servicesFormatted}</p>

        <h3>Additional Details</h3>
        <p>${data.message}</p>
      `,
    });
    */

    // TODO: Send confirmation email to customer
    /*
    await sendEmail({
      to: data.email,
      subject: 'Quote Request Received - RVA Snow Removal',
      html: `
        <h2>Thank You for Your Quote Request!</h2>
        <p>Hi ${data.name},</p>
        <p>We've received your quote request for the following services:</p>
        <ul>
          ${data.services.map(s => `<li>${s}</li>`).join('')}
        </ul>
        <p>Our team is preparing a detailed quote based on your requirements.
        We'll contact you within 24 hours via ${data.preferredContact}.</p>
        <p>Best regards,<br/>RVA Snow Removal Team</p>
      `,
    });
    */

    // Log for development (remove in production)
    console.log("Quote request submission:", data);

    // Return success
    return NextResponse.json(
      {
        success: true,
        message:
          "Quote request received! We'll prepare your custom quote and respond within 24 hours.",
        quoteId: `QUOTE-${Date.now()}`, // Generate a reference ID
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Quote request error:", error);
    return NextResponse.json(
      {
        error: "Failed to process quote request",
        message: "An unexpected error occurred. Please try again.",
      },
      { status: 500 }
    );
  }
}

