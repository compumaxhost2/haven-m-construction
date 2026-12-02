import { NextResponse } from 'next/server';
import { testimonials } from '../../../data/siteData';

export const revalidate = 3600; // Cache Google Places response for 1 hour

interface GoogleReviewItem {
  name?: string;
  relativePublishTimeDescription?: string;
  rating?: number;
  text?: { text?: string };
  originalText?: { text?: string };
  authorAttribution?: {
    displayName?: string;
    uri?: string;
    photoUri?: string;
  };
}

export async function GET() {
  const apiKey = process.env.GOOGLE_PLACES_API_KEY;
  const placeId = process.env.GOOGLE_PLACE_ID || 'ChIJndCjWfxDHaERtAQTX0ZS1kA';

  if (!apiKey) {
    return NextResponse.json({
      rating: 5.0,
      userRatingCount: testimonials.length,
      googleMapsUri: 'https://g.page/r/CbQEE19GUtZAEBI/review',
      reviews: testimonials,
      source: 'fallback',
    });
  }

  try {
    const res = await fetch(
      `https://places.googleapis.com/v1/places/${placeId}?languageCode=en`,
      {
        headers: {
          'X-Goog-Api-Key': apiKey,
          'X-Goog-FieldMask': 'id,displayName,rating,userRatingCount,reviews,googleMapsUri',
        },
        next: { revalidate: 3600 },
      }
    );

    if (!res.ok) {
      throw new Error(`Places API error: ${res.status}`);
    }

    const data = await res.json();
    const liveReviews: GoogleReviewItem[] = Array.isArray(data.reviews) ? data.reviews : [];

    const mappedReviews =
      liveReviews.length > 0
        ? liveReviews.map((rev, idx) => ({
            quote: rev.originalText?.text || rev.text?.text || '',
            author: rev.authorAttribution?.displayName || 'Verified Client',
            role: rev.relativePublishTimeDescription
              ? `${rev.relativePublishTimeDescription} · Google Review`
              : 'Verified Client · Google Review',
            rating: rev.rating || 5,
            url: rev.authorAttribution?.uri || data.googleMapsUri || 'https://g.page/r/CbQEE19GUtZAEBI/review',
            photoUri: rev.authorAttribution?.photoUri || null,
            dark: idx % 2 === 0,
          })).filter((r) => r.quote.length > 0)
        : testimonials;

    return NextResponse.json({
      rating: typeof data.rating === 'number' ? data.rating : 5.0,
      userRatingCount: typeof data.userRatingCount === 'number' ? data.userRatingCount : testimonials.length,
      googleMapsUri: data.googleMapsUri || 'https://g.page/r/CbQEE19GUtZAEBI/review',
      reviews: mappedReviews.length > 0 ? mappedReviews : testimonials,
      source: liveReviews.length > 0 ? 'google_places_live' : 'google_rating_with_verified_reviews',
    });
  } catch (error) {
    console.error('Failed to fetch Google Places reviews:', error);
    return NextResponse.json({
      rating: 5.0,
      userRatingCount: testimonials.length,
      googleMapsUri: 'https://g.page/r/CbQEE19GUtZAEBI/review',
      reviews: testimonials,
      source: 'fallback',
    });
  }
}
