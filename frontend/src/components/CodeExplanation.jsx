import Markdown from "react-markdown";
import remarkGfm from "remark-gfm";

const CodeExplanation = ({ explanation }) => {
  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(explanation);
      alert("Copied!");
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="w-full max-w-4xl mt-6 bg-gray-50 p-6 rounded-2xl shadow-lg">
      
      <div className="flex justify-between items-center mb-2">
        <h2 className="text-xl font-semibold">Explanation:</h2>
        <button
          onClick={handleCopy}
          className="px-3 py-1 text-sm bg-black text-white rounded-lg hover:opacity-80"
        >
          Copy
        </button>
      </div>

      <Markdown remarkPlugins={[remarkGfm]}>
        {explanation}
      </Markdown>
    </div>
  );
};

export default CodeExplanation;