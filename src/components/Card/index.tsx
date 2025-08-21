import type { NormalizedArticle } from '../../types/article';

interface CardProps {
  article: NormalizedArticle;
  source: string;
}

const Card = ({ article, source }: CardProps) => {
  const date = new Date(article.publishedAt).toLocaleDateString("id-ID", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });

  return (
    <a
      href={article.url}
      target="_blank"
      rel="noopener noreferrer"
      className="flex flex-col gap-2 cursor-pointer group"
    >
      <div className="relative w-full h-48 overflow-hidden rounded-lg">
        <img
          src={article.urlToImage}
          alt={article.title}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
          onError={(e) => {
            e.currentTarget.src =
              "https://online.jwu.edu/wp-content/uploads/2024/03/JWU_March_Applications_AI.jpg";
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/20 to-transparent"></div>
        <div className="absolute bottom-2 left-2 right-2 text-white">
          <p className="text-xs opacity-80 line-clamp-2">
            <span className="text-[0.7rem] bg-blue-500 px-1 rounded">
              {source}
            </span>
            <br />
            {date} • {article.author}
          </p>
          <p className="text-sm font-semibold line-clamp-2">{article.title}</p>
        </div>
      </div>
    </a>
  );
};

export default Card;