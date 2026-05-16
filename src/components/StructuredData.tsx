import React from 'react';

export function StructuredData() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "name": "مصنع الذهبية للأحذية",
    "image": "https://ais-dev-psneu5edau4lkdvzc5f5nf-12636288887.europe-west2.run.app/logo.png",
    "@id": "",
    "url": "https://ais-dev-psneu5edau4lkdvzc5f5nf-12636288887.europe-west2.run.app",
    "telephone": "01234567890",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "المنطقة الصناعية",
      "addressLocality": "العبور",
      "addressRegion": "القاهرة",
      "postalCode": "",
      "addressCountry": "EG"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": 30.2281,
      "longitude": 31.4243
    },
    "openingHoursSpecification": {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Sunday"
      ],
      "opens": "09:00",
      "closes": "17:00"
    }
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
