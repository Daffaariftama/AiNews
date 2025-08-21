import { useEffect, useState } from "react";
import "./App.css";
import useDebounce from "./hooks/useDebounce";
import type { NormalizedArticle } from "../src/types/article";
import { fetchAllNews } from "./services/newsApi";
import Card from "./components/Card";
import HeroArticle from "./components/HeroArticle";
import SearchBar from "./components/SearchBar";
import Loading from "./components/Loading";

function App() {
  const [articles, setArticles] = useState<NormalizedArticle[]>([]);
  const [query, setQuery] = useState(""); 
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const debounceValue = useDebounce(query, 500);

  useEffect(() => {
    const fetchNews = async (searchQuery: string = "artificial intelligence") => {
      try {
        setLoading(true);
        setError(null);

        const fetchedArticles = await fetchAllNews(searchQuery);
        setArticles(fetchedArticles);

        if (fetchedArticles.length === 0) {
          setError(
            "No articles found for your search. Try a different keyword."
          );
        }
      } catch (err) {
        setError(
          err instanceof Error ? err.message : "An unknown error occurred"
        );
        console.error("Error fetching AI news:", err);
      } finally {
        setLoading(false);
      }
    };


    if (debounceValue.trim().length === 0) {
      fetchNews("artificial intelligence");
    } else {
      fetchNews(debounceValue);
    }
  }, [debounceValue]);

  return (
    <div className="mx-2 sm:container sm:mx-auto">
      <div className="w-40 mx-auto">
        <img
          className="w-full"
          src="https://aiworld-summit.com/wp-content/uploads/2023/12/AI-NEWS-logo.png"
          alt="AI News Logo"
        />
      </div>
      
      <SearchBar value={query} onChange={setQuery} />
      
      {loading && <Loading query={query} />}

      {error && (
        <div className="text-center py-10 text-red-500">
          <p>Error: {error}</p>
          <button
            onClick={() => window.location.reload()}
            className="mt-4 px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
          >
            Try Again
          </button>
        </div>
      )}

      {!loading && !error && articles.length > 0 && (
        <>
          <h1 className="text-2xl font-bold my-6">
            {query === ""
              ? "Latest Artificial Intelligence News"
              : `Search Results for "${query}"`}
          </h1>
          <p className="mb-6 text-gray-600">
            {articles.length} articles found from multiple sources
          </p>

          {articles[0] && <HeroArticle article={articles[0]} />}

          <div className="grid grid-cols-2 gap-x-2 gap-y-5 sm:grid-cols-3 lg:grid-cols-4">
            {articles.slice(1).map((article, index) => (
              <Card
                key={`${index}-${article.title}-${article.source}`}
                article={article}
                source={article.source}
              />
            ))}
          </div>
        </>
      )}

      {!loading &&
        !error &&
        articles.length === 0 &&
        query.trim().length > 0 && (
          <div className="text-center py-10 text-gray-500">
            <p>No articles found for "{query}". Try a different search term.</p>
          </div>
        )}
    </div>
  );
}

export default App;