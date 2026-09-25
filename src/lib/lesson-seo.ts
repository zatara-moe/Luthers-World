// Structured data for lesson and book pages (what search and AI engines read).
import { SITE } from "./site";
import type { Book, Stop } from "./lessons";

const publisher = { "@type": "Organization", name: "Hope for Americans", url: `${SITE}/about` };

export function lessonLd(book: Book, stop: Stop, url: string, bookUrl: string, image: string, description: string, lang: string, learnName: string, learnUrl: string) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "LearningResource",
        "@id": url + "#lesson",
        name: stop.question,
        headline: stop.question,
        description,
        url,
        image,
        inLanguage: lang,
        learningResourceType: "Lesson",
        isAccessibleForFree: true,
        position: stop.n,
        teaches: stop.terms.map((x) => x.name),
        citation: stop.readings.map((r) => r.ref),
        isPartOf: { "@type": "Course", "@id": bookUrl + "#course", name: book.title, url: bookUrl },
        publisher,
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: learnName, item: learnUrl },
          { "@type": "ListItem", position: 2, name: book.title, item: bookUrl },
          { "@type": "ListItem", position: 3, name: stop.question, item: url },
        ],
      },
    ],
  };
}

export function bookLd(book: Book, url: string, lang: string, stopUrl: (s: Stop) => string, learnName: string, learnUrl: string) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Course",
        "@id": url + "#course",
        name: book.title,
        description: book.line,
        url,
        inLanguage: lang,
        isAccessibleForFree: true,
        provider: publisher,
        offers: { "@type": "Offer", price: "0", priceCurrency: "USD", category: "Free" },
        hasCourseInstance: { "@type": "CourseInstance", courseMode: "Online", courseWorkload: `${book.stops.length} short lessons` },
        hasPart: book.stops.map((s) => ({ "@type": "LearningResource", name: s.question, url: stopUrl(s), position: s.n })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: learnName, item: learnUrl },
          { "@type": "ListItem", position: 2, name: book.title, item: url },
        ],
      },
    ],
  };
}
