"use client";

import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { articles, type Article, dictionary, sentenceTranslations } from "@/lib/data";

export default function Home() {
  const [selectedArticle, setSelectedArticle] = useState<Article | null>(articles[0]);
  const [vocabulary, setVocabulary] = useState<Map<string, string>>(new Map());
  const [popoverOpen, setPopoverOpen] = useState<string | null>(null);
  const [sentencePopoverOpen, setSentencePopoverOpen] = useState<string | null>(null);

  const speakText = (text: string, lang: string = "nb-NO") => {
    if ("speechSynthesis" in window) {
      // Cancel any ongoing speech
      window.speechSynthesis.cancel();
      
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = lang;
      utterance.rate = 0.9; // Slightly slower for better comprehension
      
      window.speechSynthesis.speak(utterance);
    }
  };

  const handleWordClick = (word: string, cleanWord: string, e?: React.MouseEvent) => {
    const meaning = dictionary[cleanWord];
    
    if (meaning) {
      // If popover is already open for this word, read it
      if (popoverOpen === cleanWord) {
        speakText(cleanWord);
        return;
      }
      
      setVocabulary((prev) => {
        const newVocab = new Map(prev);
        
        // Remove and re-add to move to top (end of Map, which becomes top after reverse)
        newVocab.delete(cleanWord);
        newVocab.set(cleanWord, meaning);
        
        return newVocab;
      });
      setPopoverOpen(cleanWord);
    }
  };

  const handleSentenceClick = (sentence: string) => {
    const trimmedSentence = sentence.trim();
    const translation = sentenceTranslations[trimmedSentence];
    
    if (translation) {
      // If popover is already open for this sentence, read it
      if (sentencePopoverOpen === trimmedSentence) {
        speakText(trimmedSentence);
        return;
      }
      
      setSentencePopoverOpen(trimmedSentence);
    }
  };

  const splitTextIntoSentences = (text: string): string[] => {
    // Split by sentence-ending punctuation, keeping the punctuation with the sentence
    const sentences: string[] = [];
    let currentSentence = "";
    
    for (let i = 0; i < text.length; i++) {
      currentSentence += text[i];
      
      // Check if we hit sentence-ending punctuation followed by space or end of text
      if (/[.!?]/.test(text[i])) {
        // Check if next char is space, newline, or end of string
        if (i === text.length - 1 || /\s/.test(text[i + 1])) {
          sentences.push(currentSentence.trim());
          currentSentence = "";
          // Skip the space after punctuation
          if (i < text.length - 1 && /\s/.test(text[i + 1])) {
            i++; // Skip the space
          }
        }
      }
    }
    
    // Add any remaining text as a sentence
    if (currentSentence.trim()) {
      sentences.push(currentSentence.trim());
    }
    
    return sentences.filter(s => s.length > 0);
  };

  const splitTextIntoWords = (text: string) => {
    return text.split(/(\s+|[.,!?;:])/);
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case "Beginner":
        return "bg-green-500";
      case "Intermediate":
        return "bg-yellow-500";
      case "Advanced":
        return "bg-red-500";
      default:
        return "bg-gray-500";
    }
  };

  return (
    <div className="min-h-screen bg-background p-2 md:p-3 lg:p-4">
      <div className="mx-auto max-w-7xl">
        <h1 className="mb-6 text-center text-2xl font-bold tracking-tight text-foreground/90 md:text-3xl lg:text-4xl">
          Read Along - Learn Norwegian
        </h1>
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:gap-4">
          {/* Left Section - Articles List */}
          <div className="lg:col-span-3">
            <Card className="h-[calc(100vh-2rem)] md:h-[calc(100vh-3rem)] lg:h-[calc(100vh-4rem)] shadow-lg border-0 flex flex-col">
              <CardHeader className="flex-shrink-0">
                <CardTitle className="text-xl">Articles</CardTitle>
                <CardDescription>Select an article to read</CardDescription>
              </CardHeader>
              <CardContent className="flex-1 overflow-y-auto">
                <div className="space-y-3">
                  {articles.map((article) => (
                    <div
                      key={article.id}
                      onClick={() => {
                        setSelectedArticle(article);
                        setVocabulary(new Map());
                      }}
                      className={`cursor-pointer rounded-lg p-4 transition-all duration-200 hover:bg-accent hover:shadow-md hover:scale-[1.02] ${
                        selectedArticle?.id === article.id
                          ? "bg-accent shadow-sm scale-[1.01]"
                          : ""
                      }`}
                    >
                      <h3 className="font-semibold flex items-start gap-2">
                        <span
                          className={`w-2 h-2 rounded-full mt-1.5 flex-shrink-0 ${getDifficultyColor(
                            article.difficulty
                          )}`}
                        />
                        <span>{article.englishTitle}</span>
                      </h3>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Middle Section - Article Content */}
          <div className="lg:col-span-6">
            <Card className="h-full shadow-lg border-0">
              <CardHeader>
                <CardTitle className="text-xl">
                  {selectedArticle?.englishTitle || "Select an article"}
                </CardTitle>
                {selectedArticle && (
                  <CardDescription className="text-muted-foreground">
                    {selectedArticle.title}
                  </CardDescription>
                )}
              </CardHeader>
              <CardContent>
                {selectedArticle ? (
                  <div className="prose prose-sm max-w-none dark:prose-invert">
                    <div className="leading-relaxed text-base md:text-lg ">
                      {splitTextIntoSentences(selectedArticle.content).map((sentence, sentenceIndex) => {
                        const trimmedSentence = sentence.trim();
                        const translation = sentenceTranslations[trimmedSentence];
                        
                        const renderWords = () => {
                          return splitTextIntoWords(trimmedSentence).map((word, wordIndex) => {
                            const cleanWord = word
                              .toLowerCase()
                              .replace(/[.,!?;:]/g, "");
                            const isWord = cleanWord && dictionary[cleanWord];
                            const isWhitespace = /^\s+$/.test(word);
                            const isPunctuation = /^[.,!?;:]+$/.test(word);

                            if (isWhitespace) {
                              return <span key={wordIndex}>{word}</span>;
                            }

                            if (isPunctuation) {
                              return <span key={wordIndex}>{word}</span>;
                            }

                            if (isWord) {
                              return (
                                <Popover
                                  key={wordIndex}
                                  open={popoverOpen === cleanWord}
                                  onOpenChange={(open) =>
                                    setPopoverOpen(open ? cleanWord : null)
                                  }
                                >
                                  <PopoverTrigger asChild>
                                    <span
                                      className="cursor-pointer rounded px-1.5 py-0.5 text-primary transition-all duration-200 hover:bg-accent hover:shadow-sm"
                                      onClick={(e) => {
                                        e.preventDefault();
                                        e.stopPropagation();
                                        handleWordClick(word, cleanWord, e);
                                      }}
                                      onMouseLeave={() => {
                                        setPopoverOpen(null);
                                      }}
                                    >
                                      {word}
                                    </span>
                                  </PopoverTrigger>
                                  <PopoverContent 
                                    side="top"
                                    className="w-auto p-3 shadow-xl border-border/20"
                                    onMouseLeave={() => {
                                      setPopoverOpen(null);
                                    }}
                                  >
                                    <div className="text-sm space-y-1">
                                      <div className="font-semibold text-primary">
                                        {cleanWord}
                                      </div>
                                      <div className="text-muted-foreground">
                                        {dictionary[cleanWord]}
                                      </div>
                                    </div>
                                  </PopoverContent>
                                </Popover>
                              );
                            }

                            return <span key={wordIndex}>{word}</span>;
                          });
                        };

                        if (translation) {
                          return (
                            <Popover
                              key={`sentence-${sentenceIndex}`}
                              open={sentencePopoverOpen === trimmedSentence}
                              onOpenChange={(open) =>
                                setSentencePopoverOpen(open ? trimmedSentence : null)
                              }
                            >
                              <PopoverTrigger asChild>
                                <span
                                  data-sentence
                                  className="inline cursor-pointer rounded-md px-2 py-1.5 transition-all duration-200 hover:bg-accent/50 hover:shadow-sm"
                                  onClick={(e) => {
                                    e.preventDefault();
                                    e.stopPropagation();
                                    handleSentenceClick(trimmedSentence);
                                  }}
                                  onMouseLeave={() => {
                                    setSentencePopoverOpen(null);
                                  }}
                                >
                                  {renderWords()}
                                </span>
                              </PopoverTrigger>
                              <PopoverContent 
                                side="top"
                                className="w-auto max-w-md p-3 shadow-xl border-border/20"
                                onMouseLeave={() => {
                                  setSentencePopoverOpen(null);
                                }}
                              >
                                <div className="text-sm space-y-1">
                                  <div className="font-semibold text-primary mb-2">
                                    Sentence Translation
                                  </div>
                                  <div className="text-muted-foreground italic mb-2">
                                    {trimmedSentence}
                                  </div>
                                  <div className="text-foreground">
                                    {translation}
                                  </div>
                                </div>
                              </PopoverContent>
                            </Popover>
                          );
                        }

                        // If no translation, just render the sentence normally
                        return (
                          <span key={`sentence-${sentenceIndex}`} className="inline">
                            {renderWords()}
                          </span>
                        );
                      })}
                    </div>
                  </div>
                ) : (
                  <p className="text-muted-foreground">
                    Please select an article from the list
                  </p>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Right Section - Vocabulary List */}
          <div className="lg:col-span-3">
            <Card className="h-[calc(100vh-2rem)] md:h-[calc(100vh-3rem)] lg:h-[calc(100vh-4rem)] shadow-lg border-0 flex flex-col">
              <CardHeader className="flex-shrink-0">
                <CardTitle className="text-xl">Vocabulary</CardTitle>
                <CardDescription>
                  {vocabulary.size} {vocabulary.size === 1 ? 'word' : 'words'} saved
                </CardDescription>
              </CardHeader>
              <CardContent className="flex-1 overflow-y-auto">
                {vocabulary.size > 0 ? (
                  <div className="space-y-3">
                    {Array.from(vocabulary.entries())
                      .reverse()
                      .map(([norwegian, english]) => {
                        return (
                          <div
                            key={norwegian}
                            className="rounded-lg p-3 transition-all duration-300 hover:bg-accent hover:shadow-md animate-in fade-in-0"
                          >
                            <div className="font-semibold text-primary">
                              <span>{norwegian}</span>
                            </div>
                            <div className="text-sm text-muted-foreground mt-1">
                              {english}
                            </div>
                          </div>
                        );
                      })}
                  </div>
                ) : (
                  <p className="text-muted-foreground text-center py-8">
                    Click on words in the article to add them here
                  </p>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
