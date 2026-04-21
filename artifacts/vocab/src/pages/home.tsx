import React, { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { DAYS } from "@/data/vocabulary";
import { useLocalStorage } from "@/hooks/use-local-storage";
import { SentenceReader } from "@/components/sentence-reader";
import { WordDefinition } from "@/components/word-definition";
import { SavedWords } from "@/components/saved-words";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight, BookOpen, Library } from "lucide-react";

export default function Home() {
  const [currentDayIndex, setCurrentDayIndex] = useState(0);
  const [activeWord, setActiveWord] = useState<string | null>(null);
  const [savedWords, setSavedWords] = useLocalStorage<string[]>("vocab-saved-words", []);
  const [isSavedWordsOpen, setIsSavedWordsOpen] = useState(false);

  const currentDay = DAYS[currentDayIndex];
  
  // Track words explored today
  const [exploredWords, setExploredWords] = useState<Set<string>>(new Set());

  const handleWordClick = (word: string) => {
    setActiveWord(word);
    setExploredWords(prev => new Set(prev).add(word));
  };

  const toggleSaveWord = (word: string) => {
    setSavedWords(prev => 
      prev.includes(word) 
        ? prev.filter(w => w !== word) 
        : [...prev, word]
    );
  };

  const removeSavedWord = (word: string) => {
    setSavedWords(prev => prev.filter(w => w !== word));
  };

  const handleNextDay = () => {
    if (currentDayIndex < DAYS.length - 1) {
      setCurrentDayIndex(prev => prev + 1);
      setActiveWord(null);
      setExploredWords(new Set());
    }
  };

  const handlePrevDay = () => {
    if (currentDayIndex > 0) {
      setCurrentDayIndex(prev => prev - 1);
      setActiveWord(null);
      setExploredWords(new Set());
    }
  };

  // Deselect word when clicking outside
  const handleBackgroundClick = (e: React.MouseEvent) => {
    // Only deselect if clicking directly on the main container
    if (e.target === e.currentTarget) {
      setActiveWord(null);
    }
  };

  return (
    <div 
      className="min-h-screen bg-background text-foreground flex flex-col relative selection:bg-primary/20 selection:text-primary"
      onClick={handleBackgroundClick}
    >
      {/* Header */}
      <header className="px-6 py-6 flex items-center justify-between z-10 bg-background/80 backdrop-blur-sm border-b sticky top-0">
        <div className="flex items-center gap-2">
          <div className="bg-primary/10 p-2 rounded-lg">
            <BookOpen className="h-5 w-5 text-primary" />
          </div>
          <span className="font-serif font-semibold text-lg tracking-tight">Lumina</span>
        </div>
        
        <Button 
          variant="outline" 
          size="sm" 
          onClick={() => setIsSavedWordsOpen(true)}
          className="font-serif"
        >
          <Library className="h-4 w-4 mr-2" />
          Collection ({savedWords.length})
        </Button>
      </header>

      {/* Main Content Area */}
      <main 
        className="flex-1 w-full max-w-2xl mx-auto px-6 py-12 md:py-20 flex flex-col"
        onClick={handleBackgroundClick}
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={currentDay.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className="flex-1 flex flex-col"
            onClick={handleBackgroundClick}
          >
            <div className="mb-12 text-center" onClick={handleBackgroundClick}>
              <span className="text-primary font-serif italic text-sm tracking-widest uppercase block mb-3">
                {currentDay.title}
              </span>
              <h1 className="text-3xl md:text-4xl font-serif font-medium text-foreground tracking-tight">
                {currentDay.description}
              </h1>
              
              {exploredWords.size > 0 && (
                <motion.div 
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  className="mt-6 text-sm text-muted-foreground font-sans flex items-center justify-center gap-2"
                >
                  <span className="inline-block w-1.5 h-1.5 rounded-full bg-primary/50" />
                  <span>Explored {exploredWords.size} word{exploredWords.size === 1 ? '' : 's'} today</span>
                  <span className="inline-block w-1.5 h-1.5 rounded-full bg-primary/50" />
                </motion.div>
              )}
            </div>

            <div className="space-y-10 md:space-y-12 pb-32" onClick={handleBackgroundClick}>
              {currentDay.sentences.map((sentence, idx) => (
                <motion.p 
                  key={`${currentDay.id}-sent-${idx}`}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: idx * 0.1 }}
                  className="pl-4 md:pl-6 border-l-2 border-primary/10 hover:border-primary/40 transition-colors"
                >
                  <SentenceReader 
                    sentence={sentence} 
                    onWordClick={handleWordClick}
                    activeWord={activeWord}
                  />
                </motion.p>
              ))}
            </div>
            
            {/* End of Day State */}
            {exploredWords.size > 5 && (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="mt-auto pt-10 border-t border-border/50 text-center pb-20"
              >
                <h3 className="font-serif text-xl text-foreground mb-2">A restful pause.</h3>
                <p className="text-muted-foreground text-sm font-sans mb-6 max-w-sm mx-auto">
                  You've spent time with several words today. Take a moment to review them in your collection, or continue to the next page when you're ready.
                </p>
                <Button 
                  onClick={handleNextDay} 
                  disabled={currentDayIndex === DAYS.length - 1}
                  className="font-serif tracking-wide"
                >
                  Turn the Page
                </Button>
              </motion.div>
            )}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Navigation Footer */}
      <footer className="fixed bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-background via-background/90 to-transparent pointer-events-none">
        <div className="max-w-2xl mx-auto flex justify-between items-end pointer-events-auto">
          <Button
            variant="ghost"
            size="icon"
            onClick={handlePrevDay}
            disabled={currentDayIndex === 0}
            className="rounded-full h-10 w-10 bg-background/50 backdrop-blur-md shadow-sm border border-border/50 text-muted-foreground hover:text-foreground"
          >
            <ChevronLeft className="h-5 w-5" />
          </Button>

          <Button
            variant="ghost"
            size="icon"
            onClick={handleNextDay}
            disabled={currentDayIndex === DAYS.length - 1}
            className="rounded-full h-10 w-10 bg-background/50 backdrop-blur-md shadow-sm border border-border/50 text-muted-foreground hover:text-foreground"
          >
            <ChevronRight className="h-5 w-5" />
          </Button>
        </div>
      </footer>

      {/* Overlays */}
      <WordDefinition 
        word={activeWord}
        onClose={() => setActiveWord(null)}
        isSaved={activeWord ? savedWords.includes(activeWord) : false}
        onToggleSave={toggleSaveWord}
      />

      <SavedWords 
        savedWordIds={savedWords}
        onRemoveWord={removeSavedWord}
        open={isSavedWordsOpen}
        onOpenChange={setIsSavedWordsOpen}
      />
    </div>
  );
}
