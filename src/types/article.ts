export interface Article {
  // Common properties
  title?: string;
  author?: string;

  // The Guardian properties
  webTitle?: string;
  webUrl?: string;
  fields?: { thumbnail?: string };
  webPublicationDate?: string;
  tags?: Array<{ webTitle?: string }>;

  // GNews properties
  url?: string;
  image?: string;
  publishedAt?: string;
  source?: { name?: string };

  // NewsData.io properties
  link?: string;
  image_url?: string;
  creator?: string[];
  pubDate?: string;
}

export interface NormalizedArticle {
  title: string;
  url: string;
  urlToImage?: string;
  author: string;
  publishedAt: string;
  source: string;
}