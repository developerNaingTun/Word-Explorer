import React, { useMemo } from "react";
import { STOP_WORDS } from "@/data/vocabulary";
import { cn } from "@/lib/utils";

interface SentenceReaderProps {
  sentence: string;
  onWordClick: (word: string) => void;
  activeWord: string | null;
}

export function SentenceReader({ sentence, onWordClick, activeWord }: SentenceReaderProps) {
  const words = useMemo(() => {
    // Split by words and punctuation, keeping punctuation attached to the word or separate
    // This regex splits on spaces or punctuation boundaries.
    const parts = sentence.match(/[\w']+|[.,!?;:]|\s+/g) || [];
    
    return parts.map((part, index) => {
      const isWhitespaceOrPunctuation = /^[\s.,!?;:]+$/.test(part);
      const cleanWord = part.toLowerCase().replace(/[^a-z']/g, '');
      const isClickable = !isWhitespaceOrPunctuation && !STOP_WORDS.has(cleanWord) && cleanWord.length > 0;
      
      return {
        text: part,
        cleanWord,
        isClickable,
        id: `${index}-${cleanWord}`
      };
    });
  }, [sentence]);

  return (
    <span className="text-xl md:text-2xl leading-relaxed text-foreground/90 font-serif">
      {words.map((word, index) => {
        if (!word.isClickable) {
          return (
            <span key={word.id} className="text-muted-foreground/80 transition-colors duration-300">
              {word.text}
            </span>
          );
        }

        const isActive = activeWord === word.cleanWord;

        return (
          <button
            key={word.id}
            onClick={() => onWordClick(word.cleanWord)}
            className={cn(
              "relative inline-block transition-all duration-300 rounded-sm outline-none px-0.5 -mx-0.5",
              "hover:text-primary hover:bg-primary/5 focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2",
              isActive ? "text-primary bg-primary/10 font-medium" : "text-foreground cursor-pointer underline decoration-muted-foreground/30 underline-offset-4 hover:decoration-primary/50"
            )}
          >
            {word.text}
          </button>
        );
      })}
    </span>
  );
}
