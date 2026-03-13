import { NextResponse } from "next/server";
import { generateInvoicePdf } from "@/lib/pdf/generate";
import type { InvoiceData } from "@/lib/pdf/templates/report-template";

export async function GET() {
  try {
    // Example invoice data — replace with real data from your database
    const invoiceData: InvoiceData = {
      invoiceNumber: "INV-001",
      date: new Date().toLocaleDateString(),
      dueDate: new Date(
        Date.now() + 30 * 24 * 60 * 60 * 1000
      ).toLocaleDateString(),
      customerName: "Jane Doe",
      customerEmail: "jane@example.com",
      items: [
        {
          description: "Monthly Subscription",
          quantity: 1,
          unitPrice: 29.99,
          total: 29.99,
        },
        {
          description: "Additional Storage (50GB)",
          quantity: 2,
          unitPrice: 4.99,
          total: 9.98,
        },
      ],
      total: 39.97,
    };

    const pdfBuffer = await generateInvoicePdf(invoiceData);

    return new NextResponse(pdfBuffer, {
      status: 200,
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": `attachment; filename="invoice-${invoiceData.invoiceNumber}.pdf"`,
      },
    });
  } catch (error) {
    console.error("PDF generation failed:", error);
    return NextResponse.json(
      { error: "Failed to generate PDF" },
      { status: 500 }
    );
  }
}
