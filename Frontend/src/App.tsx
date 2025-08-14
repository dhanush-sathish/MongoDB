import { useEffect, useState, useContext } from "react";
import QuoteForm from "./components/QuoteForm";
import QuoteList from "./components/QuoteList";
import type { Quote } from "@/api/quotes";
import { getQuotes, createQuote, updateQuote, deleteQuote } from "./api/quotes";
import { Toaster, toast } from "sonner";
import { ThemeContext } from "./context/ThemeContext";
import { Button } from "@/components/ui/button";

export default function App() {
  const [quotes, setQuotes] = useState<Quote[]>([]);
  const [loading, setLoading] = useState(false);
  const { theme, toggleTheme } = useContext(ThemeContext);

  const fetchQuotes = async () => {
    setLoading(true);
    try {
      const res = await getQuotes();
      setQuotes(res.data);
    } catch {
      toast.error("❌ Failed to load quotes");
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchQuotes();
  }, []);

  const handleAdd = async (text: string) => {
    try {
      await createQuote(text);
      toast.success("✨ Quote added!", { duration: 1000 });
      fetchQuotes();
    } catch {
      toast.error("❌ Failed to add quote", { duration: 1000 });
    }
  };

  const handleEdit = async (id: string, text: string) => {
    try {
      await updateQuote(id, text);
      toast.success("✏️ Quote updated!", { duration: 1000 });
      fetchQuotes();
    } catch {
      toast.error("❌ Failed to update quote", { duration: 1000 });
    }
  };

  const handleDelete = async (id: string) => {
    if (confirm("🗑️ Delete this quote?")) {
      try {
        await deleteQuote(id);
        toast.success("🗑️ Quote deleted!", { duration: 1000 });
        fetchQuotes();
      } catch {
        toast.error("❌ Failed to delete quote", { duration: 1000 });
      }
    }
  };

  return (
    <div className="p-4 max-w-4xl mx-auto m-4 items-center justify-center border-2 backdrop-blur-2xl bg-white dark:bg-gray-900 text-black dark:text-white min-h-screen transition-colors">
      {/* Header */}
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-2xl font-bold">💬 Quotes Manager</h1>
        <Button
          variant="ghost"
          size="icon"
          onClick={toggleTheme}
          className="p-2 rounded-full hover:bg-gray-200  hover:border-indigo-500 dark:hover:bg-gray-700 transition-colors border-2"
          aria-label="Toggle theme"
        >
        {theme === "dark" ? (
          <span className="text-yellow-400 text-lg">🌞</span>
          ) : (
          <span className="text-indigo-500 text-lg">🌜</span>
          )}
        </Button>
      </div>

      {/* Add Quote Form */}
      <QuoteForm onAdd={handleAdd} />

      {/* Quotes List */}
      {loading ? (
        <p className="text-center">⏳ Loading...</p>
      ) : (
        <QuoteList quotes={quotes} onEdit={handleEdit} onDelete={handleDelete} />
      )}

      <Toaster position="top-center" />
    </div>
  );
}
