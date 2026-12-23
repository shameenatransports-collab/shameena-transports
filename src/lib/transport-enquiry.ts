import { INDIAN_MOBILE, schema, text } from "@/lib/validate";

export type EnquiryForm = { name: string; phone: string; route: string; service: string; details?: string };

export const enquirySchema = schema<EnquiryForm>({
  name: text({ min: [2, "Enter your name"], max: [100, "Name is too long"] }),
  phone: text({ pattern: [INDIAN_MOBILE, "Enter a valid Indian mobile number"] }),
  route: text({ min: [2, "Enter pickup and delivery city"], max: [140, "Route is too long"] }),
  service: text({ min: [2, "Enter the service needed"], max: [120, "Service is too long"] }),
  details: text({ max: [500, "Details must be under 500 characters"], optional: true }),
});

const PAGE_PATH = /^\/[a-z0-9/-]*$/i;

export function transportEnquiryUrl(input: unknown, pagePath: string) {
  const data = enquirySchema.parse(input);
  if (typeof pagePath !== "string" || pagePath.length > 250 || !PAGE_PATH.test(pagePath)) throw new Error("Invalid page path");
  const path = pagePath;
  const message = `STA Corporate Solutions enquiry\nName: ${data.name}\nPhone: ${data.phone}\nRoute/City: ${data.route}\nService: ${data.service}${data.details ? `\nDetails: ${data.details}` : ""}\nPage: https://sta-corporate.in${path}`;
  return `https://wa.me/919443033055?text=${encodeURIComponent(message)}`;
}