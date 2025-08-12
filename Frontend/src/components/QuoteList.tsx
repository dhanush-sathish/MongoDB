import QuoteItem from "./QuoteItem";
import type { Quote } from "@/api/quotes";

type Props = {
  quotes: Quote[];
  onEdit: (id: string, text: string) => void;
  onDelete: (id: string) => void;
};

export default function QuoteList({ quotes, onEdit, onDelete }: Props) {
  if (!quotes.length) return <p className="text-center text-gray-500">No quotes yet.</p>;

  return (
    <div className="grid gap-4">
      {quotes.map((q) => (
        <QuoteItem key={q._id} quote={q} onEdit={onEdit} onDelete={onDelete} />
      ))}
    </div>
  );
}
