interface LoadingProps {
  query?: string;
}

const Loading = ({ query }: LoadingProps) => {
  return (
    <div className="text-center py-10">
      <div className="inline-block animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-blue-500 mr-2"></div>
      <br />
      {query ? `Searching for "${query}"...` : "Loading AI news..."}
    </div>
  );
};

export default Loading;