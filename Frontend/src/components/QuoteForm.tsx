import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

type Props = {
  onAdd: (text: string) => void;
};

export default function QuoteForm({ onAdd }: Props) {
  const [text, setText] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!text.trim() || text.length > 120) {
      setError("Quote must be 1–120 characters");
      return;
    }
    setError("");
    onAdd(text.trim());
    setText("");
  };

  return (
    <form onSubmit={handleSubmit} className="flex gap-2 mb-4  text-black sticky top-0 border bg-white p-4 shadow z-10  rounded-2xl">
      <Input
        placeholder="Add a quote..."
        className=" hover:border-indigo-500 border-indigo-500"
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <Button
        type="submit"
        className="bg-gradient-to-r from-indigo-500 to-purple-500 text-white px-4 py-2 rounded-lg hover:scale-105 transition-transform"
      >
        <span>Add</span>
      </Button>
      {error && <p className="text-red-500   text-sm">{error}</p>}
    </form>
  );
}
