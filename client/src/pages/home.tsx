import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Sparkles } from "lucide-react";

export default function Home() {
  const [name, setName] = useState("");
  const [greeting, setGreeting] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim()) {
      setGreeting(`Hello, ${name}! It's great to meet you.`);
      setIsSubmitted(true);
    }
  };

  const reset = () => {
    setIsSubmitted(false);
    setName("");
    setGreeting("");
  };

  return (
    <div className="min-h-screen w-full flex items-center justify-center p-4 bg-background overflow-hidden relative">
      {/* Abstract Background Shapes */}
      <div className="absolute top-[-10%] left-[-10%] w-[50vh] h-[50vh] bg-primary/20 rounded-full blur-[100px]" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[60vh] h-[60vh] bg-secondary/60 rounded-full blur-[100px]" />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="w-full max-w-md relative z-10"
      >
        <Card className="border-none shadow-2xl shadow-primary/10 overflow-hidden backdrop-blur-sm bg-white/80">
          <CardContent className="p-8 flex flex-col items-center text-center space-y-6">
            
            <AnimatePresence mode="wait">
              {!isSubmitted ? (
                <motion.div
                  key="form"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  transition={{ duration: 0.3 }}
                  className="w-full space-y-6"
                >
                  <div className="space-y-2">
                    <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4 text-primary">
                      <Sparkles className="w-8 h-8" />
                    </div>
                    <h1 className="text-3xl font-extrabold tracking-tight text-primary">
                      Welcome!
                    </h1>
                    <p className="text-muted-foreground text-lg">
                      Let's get to know each other. What should we call you?
                    </p>
                  </div>

                  <form onSubmit={handleSubmit} className="space-y-4">
                    <Input
                      data-testid="input-name"
                      type="text"
                      placeholder="Enter your name..."
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="text-lg py-6 px-6 rounded-2xl border-2 focus-visible:ring-primary/20 transition-all bg-white"
                    />
                    <Button 
                      data-testid="button-submit"
                      type="submit" 
                      className="w-full text-lg font-bold py-6 rounded-2xl shadow-lg shadow-primary/20 hover:shadow-primary/40 hover:scale-[1.02] transition-all"
                      disabled={!name.trim()}
                    >
                      Say Hello
                    </Button>
                  </form>
                </motion.div>
              ) : (
                <motion.div
                  key="greeting"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ type: "spring", bounce: 0.5 }}
                  className="w-full space-y-8 py-8"
                >
                  <div className="space-y-4">
                    <h2 
                      data-testid="text-greeting"
                      className="text-4xl font-extrabold text-primary leading-tight"
                    >
                      {greeting}
                    </h2>
                    <p className="text-muted-foreground text-lg">
                      Hope you have a wonderful day!
                    </p>
                  </div>
                  
                  <Button 
                    variant="ghost" 
                    onClick={reset}
                    className="text-muted-foreground hover:text-primary hover:bg-primary/5 rounded-xl"
                  >
                    Start Over
                  </Button>
                </motion.div>
              )}
            </AnimatePresence>

          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}
