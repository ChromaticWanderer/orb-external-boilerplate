import { renderToBuffer } from "@react-pdf/renderer";
import { createElement } from "react";
import {
  ReportTemplate,
  type InvoiceData,
} from "./templates/report-template";

/**
 * Generate a PDF buffer from an invoice data object.
 */
export async function generateInvoicePdf(
  data: InvoiceData
): Promise<Buffer> {
  const element = createElement(ReportTemplate, { data });
  const buffer = await renderToBuffer(element);
  return Buffer.from(buffer);
}
