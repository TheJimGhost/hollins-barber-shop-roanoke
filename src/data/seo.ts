import { BUSINESS } from "./business";

export function buildStructuredData(
  siteOrigin: string,
  pathname: string,
  title: string,
  description: string
) {
  const canonical = `${siteOrigin}${pathname}`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BarberShop",
        "@id": `${siteOrigin}/#barbershop`,
        name: BUSINESS.name,
        legalName: BUSINESS.legalName,
        alternateName: BUSINESS.shortName,
        description,
        url: siteOrigin,
        image: `${siteOrigin}/og-image.jpg`,
        priceRange: "$",
        paymentAccepted: "Cash",
        currenciesAccepted: "USD",
        telephone: BUSINESS.phoneE164,
        address: {
          "@type": "PostalAddress",
          streetAddress: BUSINESS.street,
          addressLocality: BUSINESS.city,
          addressRegion: BUSINESS.state,
          postalCode: BUSINESS.zip,
          addressCountry: "US",
        },
        geo: {
          "@type": "GeoCoordinates",
          latitude: BUSINESS.lat,
          longitude: BUSINESS.lng,
        },
        hasMap: BUSINESS.mapsUrl,
        openingHoursSpecification: [
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: ["Tuesday", "Wednesday", "Thursday", "Friday"],
            opens: "08:00",
            closes: "17:00",
          },
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: "Saturday",
            opens: "08:00",
            closes: "12:00",
          },
        ],
        aggregateRating: {
          "@type": "AggregateRating",
          ratingValue: BUSINESS.rating,
          reviewCount: String(BUSINESS.reviewCount),
        },
        amenityFeature: [
          {
            "@type": "LocationFeatureSpecification",
            name: "Wheelchair accessible entrance",
            value: true,
          },
          {
            "@type": "LocationFeatureSpecification",
            name: "Wheelchair accessible parking lot",
            value: true,
          },
          {
            "@type": "LocationFeatureSpecification",
            name: "Wheelchair accessible restroom",
            value: true,
          },
          {
            "@type": "LocationFeatureSpecification",
            name: "Accepts walk-ins",
            value: true,
          },
          {
            "@type": "LocationFeatureSpecification",
            name: "Good for kids",
            value: true,
          },
          {
            "@type": "LocationFeatureSpecification",
            name: "Restroom",
            value: true,
          },
        ],
      },
      {
        "@type": "WebPage",
        "@id": `${canonical}#webpage`,
        url: canonical,
        name: title,
        description,
        about: { "@id": `${siteOrigin}/#barbershop` },
      },
    ],
  };
}
