import type { Article, NormalizedArticle } from '../types/article';
import {
  normalizeGuardianArticle,
  normalizeGNewsArticle,
  normalizeNewsDataArticle,
  filterAndSortArticles
} from '../utils/normalizers';

export const fetchGuardianNews = async (query: string): Promise<NormalizedArticle[]> => {
  try {
    const response = await fetch(
      `https://content.guardianapis.com/search?q=${encodeURIComponent(query)}&api-key=${
        import.meta.env.VITE_GUARDIAN_KEY
      }&show-fields=thumbnail&show-tags=contributor`
    );
    
    if (!response.ok) throw new Error(`Guardian API: ${response.status}`);
    
    const data = await response.json() as { response?: { results?: Article[] } };
    return data.response?.results?.map(normalizeGuardianArticle) || [];
  } catch (error) {
    console.error("Error fetching Guardian news:", error);
    return [];
  }
};

export const fetchGNews = async (query: string): Promise<NormalizedArticle[]> => {
  try {
    const response = await fetch(
      `https://gnews.io/api/v4/search?q=${encodeURIComponent(query)}&lang=en&max=10&apikey=${
        import.meta.env.VITE_GNEWS_KEY
      }`
    );
    
    if (!response.ok) throw new Error(`GNews API: ${response.status}`);
    
    const data = await response.json() as { articles?: Article[] };
    return data.articles?.map(normalizeGNewsArticle) || [];
  } catch (error) {
    console.error("Error fetching GNews:", error);
    return [];
  }
};

export const fetchNewsData = async (query: string): Promise<NormalizedArticle[]> => {
  try {
    const response = await fetch(
      `https://newsdata.io/api/1/news?apikey=${
        import.meta.env.VITE_NEWSDATA_KEY
      }&q=${encodeURIComponent(query)}&language=en`
    );
    
    if (!response.ok) throw new Error(`NewsData API: ${response.status}`);
    
    const data = await response.json() as { results?: Article[] };
    return data.results?.map(normalizeNewsDataArticle) || [];
  } catch (error) {
    console.error("Error fetching NewsData:", error);
    return [];
  }
};

export const fetchAllNews = async (query: string = "artificial intelligence") => {
  const [guardianArticles, gnewsArticles, newsDataArticles] = await Promise.all([
    fetchGuardianNews(query),
    fetchGNews(query),
    fetchNewsData(query)
  ]);

  console.log(gnewsArticles);

  const allArticles = [
    ...guardianArticles,
    ...gnewsArticles,
    ...newsDataArticles
  ];

  return filterAndSortArticles(allArticles);
};