import type { Article, NormalizedArticle } from '../types/article';

const defaultImage = "https://online.jwu.edu/wp-content/uploads/2024/03/JWU_March_Applications_AI.jpg";

export const normalizeGuardianArticle = (article: Article): NormalizedArticle => ({
  title: article.webTitle || "No title available",
  url: article.webUrl || "#",
  urlToImage: article.fields?.thumbnail || defaultImage,
  author: article.tags?.[0]?.webTitle || "Unknown",
  publishedAt: article.webPublicationDate || new Date().toISOString(),
  source: "The Guardian",
});

export const normalizeGNewsArticle = (article: Article): NormalizedArticle => ({
  title: article.title || "No title available",
  url: article.url || "#",
  urlToImage: article.image || defaultImage,
  author: article.source?.name || "Unknown",
  publishedAt: article.publishedAt || new Date().toISOString(),
  source: "GNews",
});

export const normalizeNewsDataArticle = (article: Article): NormalizedArticle => ({
  title: article.title || "No title available",
  url: article.link || "#",
  urlToImage: article.image_url || defaultImage,
  author: article.creator?.[0] || "Unknown",
  publishedAt: article.pubDate || new Date().toISOString(),
  source: "NewsData.io",
});

export const filterAndSortArticles = (articles: NormalizedArticle[]): NormalizedArticle[] => {
  return articles
    .filter(article => article.title !== "No title available" && article.url !== "#")
    .sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime());
};