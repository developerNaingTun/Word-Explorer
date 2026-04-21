import { X, BookmarkX, BookOpen } from "lucide-react";
import { DICTIONARY } from "@/data/vocabulary";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
  SheetTrigger,
} from "@/components/ui/sheet";

interface SavedWordsProps {
  savedWordIds: string[];
  onRemoveWord: (word: string) => void;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function SavedWords({ savedWordIds, onRemoveWord, open, onOpenChange }: SavedWordsProps) {
  const savedWords = savedWordIds.map(id => DICTIONARY[id]).filter(Boolean);

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent className="w-full sm:max-w-md bg-card border-l flex flex-col p-0">
        <div className="px-6 py-6 border-b bg-muted/20">
          <SheetHeader>
            <div className="flex items-center gap-2">
              <BookOpen className="text-primary h-5 w-5" />
              <SheetTitle className="font-serif text-2xl tracking-tight">Your Collection</SheetTitle>
            </div>
            <SheetDescription className="font-sans text-sm">
              Words you have saved for further reflection.
            </SheetDescription>
          </SheetHeader>
        </div>

        <ScrollArea className="flex-1 px-6">
          {savedWords.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center py-20 text-center space-y-4 opacity-70">
              <div className="h-16 w-16 rounded-full bg-muted flex items-center justify-center mb-2">
                <BookOpen className="text-muted-foreground h-8 w-8" />
              </div>
              <p className="font-serif text-xl text-foreground">A blank page.</p>
              <p className="text-sm text-muted-foreground max-w-[200px] leading-relaxed">
                Words you save while reading will gather here.
              </p>
            </div>
          ) : (
            <div className="py-6 space-y-6">
              {savedWords.map((def) => (
                <div key={def.word} className="group relative pr-8">
                  <div className="flex items-baseline gap-2 mb-1">
                    <h4 className="font-serif text-lg font-medium text-foreground">
                      {def.word}
                    </h4>
                    <span className="text-xs text-primary italic lowercase">
                      {def.partOfSpeech}
                    </span>
                  </div>
                  <p className="text-sm text-foreground/80 mb-2 leading-relaxed">
                    {def.definition}
                  </p>
                  <p className="text-sm text-muted-foreground italic border-l-2 border-primary/20 pl-3">
                    "{def.example}"
                  </p>
                  
                  <button
                    onClick={() => onRemoveWord(def.word)}
                    className="absolute right-0 top-1 text-muted-foreground/50 hover:text-destructive transition-colors opacity-0 group-hover:opacity-100 focus-visible:opacity-100 outline-none p-1 rounded-sm focus-visible:ring-2 focus-visible:ring-destructive"
                    aria-label={`Remove ${def.word}`}
                  >
                    <BookmarkX size={16} />
                  </button>
                </div>
              ))}
            </div>
          )}
        </ScrollArea>
      </SheetContent>
    </Sheet>
  );
}
