import type { NormalizedArticle } from '../../types/article';

interface HeroArticleProps {
  article: NormalizedArticle;
}

const HeroArticle = ({ article }: HeroArticleProps) => {
  return (
    <a
      href={article.url}
      target="_blank"
      rel="noopener noreferrer"
      className="block cursor-pointer mb-10 group"
    >
      <div
        className="relative h-64 sm:h-80 md:h-96 lg:h-[500px] w-full rounded-xl overflow-hidden bg-gray-200"
        style={{
          backgroundImage: `url(${article.urlToImage})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"></div>
        <div className="absolute bottom-4 left-4 right-4 text-white">
          <p className="text-sm opacity-80 mb-1">
            <span className="bg-blue-500 px-2 py-0.5 rounded text-xs">
              {article.source}
            </span>
            <br />
            {new Date(article.publishedAt).toLocaleDateString(
              "id-ID",
              {
                day: "numeric",
                month: "short",
                year: "numeric",
              }
            )}{" "}
            • {article.author}
          </p>
          <p className="font-bold text-xl sm:text-3xl line-clamp-2">
            {article.title}
          </p>
        </div>
      </div>
    </a>
  );
};

export default HeroArticle;