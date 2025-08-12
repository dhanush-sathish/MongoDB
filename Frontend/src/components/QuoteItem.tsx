import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import type { Quote } from "@/api/quotes";

type Props = {
  quote: Quote;
  onEdit: (id: string, text: string) => void;
  onDelete: (id: string) => void;
};

export default function QuoteItem({ quote, onEdit, onDelete }: Props) {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(quote.text);

  const handleSave = () => {
    if (!editText.trim() || editText.length > 120) return;
    onEdit(quote._id, editText.trim());
    setIsEditing(false);
  };

  return (
    <Card className="bg-white dark:bg-slate-800 rounded-xl shadow-md p-4 hover:shadow-lg transition-shadow duration-300">
      <CardContent className="pt-2">
        {isEditing ? (
          <Input
            value={editText}
            onChange={(e) => setEditText(e.target.value)}
          />
        ) : (
          <p>{quote.text}</p>
        )}
      </CardContent>
      <CardFooter className="flex gap-2">
        {isEditing ? (
          <>
            <Button size="sm" onClick={handleSave}>Save</Button>
            <Button size="sm" variant="secondary" onClick={() => setIsEditing(false)}>Cancel</Button>
          </>
        ) : (
          <>
            <Button size="sm" 
              className="bg-yellow-500 text-white px-4 py-2 rounded-lg hover:bg-yellow-600 hover:scale-105 transition-transform"
              onClick={() => setIsEditing(true)}>Edit✏️</Button>
            <Button size="sm" variant="destructive"
              className="bg-gradient-to-r from-pink-500 to-red-500 text-white px-4 py-2 rounded-lg hover:scale-105 transition-transform"
              onClick={() => onDelete(quote._id)}>Delete🗑️</Button>
          </>
        )}
      </CardFooter>
    </Card>
  );
}
