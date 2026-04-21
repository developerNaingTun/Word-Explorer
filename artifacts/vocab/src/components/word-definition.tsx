import { X, Bookmark, BookmarkCheck } from "lucide-react";
import { DICTIONARY } from "@/data/vocabulary";
import { Button } from "@/components/ui/button";
import { motion, AnimatePresence } from "framer-motion";

interface WordDefinitionProps {
  word: string | null;
  onClose: () => void;
  isSaved: boolean;
  onToggleSave: (word: string) => void;
}

export function WordDefinition({ word, onClose, isSaved, onToggleSave }: WordDefinitionProps) {
  const definition = word ? DICTIONARY[word] : null;

  return (
    <AnimatePresence>
      {word && definition && (
        <motion.div
          initial={{ opacity: 0, y: 10, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 10, scale: 0.98 }}
          transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="fixed bottom-6 left-1/2 -translate-x-1/2 w-full max-w-md px-4 z-50 pointer-events-none"
        >
          <div className="bg-card border shadow-xl rounded-xl p-5 sm:p-6 pointer-events-auto relative overflow-hidden flex flex-col gap-4">
            <button 
              onClick={onClose}
              className="absolute top-4 right-4 text-muted-foreground hover:text-foreground transition-colors"
            >
              <X size={18} />
              <span className="sr-only">Close</span>
            </button>
            
            <div className="pr-8">
              <div className="flex items-baseline gap-3 mb-2">
                <h3 className="font-serif text-2xl font-semibold text-foreground tracking-tight">
                  {definition.word}
                </h3>
                <span className="text-sm font-sans text-primary italic lowercase">
                  {definition.partOfSpeech}
                </span>
              </div>
              
              <p className="text-foreground/90 font-sans text-sm sm:text-base leading-relaxed mb-4">
                {definition.definition}
              </p>
              
              <div className="bg-muted/50 rounded-lg p-4 border border-border/50">
                <p className="font-serif text-muted-foreground italic text-sm sm:text-base leading-relaxed">
                  "{definition.example}"
                </p>
              </div>
            </div>

            <div className="flex justify-end mt-2">
              <Button
                variant={isSaved ? "secondary" : "outline"}
                size="sm"
                onClick={() => onToggleSave(definition.word)}
                className="font-serif tracking-wide w-full sm:w-auto transition-all"
              >
                {isSaved ? (
                  <>
                    <BookmarkCheck size={16} className="mr-2 text-primary" />
                    Saved to Collection
                  </>
                ) : (
                  <>
                    <Bookmark size={16} className="mr-2" />
                    Save Word
                  </>
                )}
              </Button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
