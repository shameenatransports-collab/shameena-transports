import { expect, test } from "bun:test";
import { citationBusinessSchema } from "../src/lib/seo/local-citations";
import { localBusinessSchema, websiteSchema, createCityTransportSchema } from "../src/lib/structured-data";

test("business identity uses the citation catalogue rather than a second transport business", () => {
  expect(localBusinessSchema).toEqual({ "@context": "https://schema.org", ...citationBusinessSchema() });
  const service = createCityTransportSchema({ name: "Coimbatore", slug: "coimbatore", metaDescription: "Local transport", geo: { lat: "11", lng: "77" } });
  expect(service.provider["@id"]).toBe("https://sta-corporate.in/#localbusiness");
});

test("the confirmed office hours exclude Sunday and cover 9 AM to 7 PM", () => {
  const hours = citationBusinessSchema().openingHoursSpecification;
  expect(hours.dayOfWeek).toEqual(["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"]);
  expect(hours.opens).toBe("09:00");
  expect(hours.closes).toBe("19:00");
});

test("business markup does not misrepresent unverified coordinates or contact as site search", () => {
  expect(localBusinessSchema).not.toHaveProperty("geo");
  expect(websiteSchema).not.toHaveProperty("potentialAction");
});