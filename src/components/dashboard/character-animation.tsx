"use client";

import { Card } from "@/components/ui/card";
import { Bot } from "lucide-react";

export default function CharacterAnimation() {
  return (
    <Card className="col-span-1 lg:col-span-3 bg-primary/10 border-primary/20 p-8 flex flex-col items-center justify-center text-center">
        <div className="w-32 h-32 rounded-full bg-primary/20 flex items-center justify-center mb-4 border-4 border-primary/30">
            <Bot className="w-16 h-16 text-primary" />
        </div>
        <h3 className="text-xl font-headline font-semibold text-primary">AI Farming Assistant</h3>
        <p className="text-muted-foreground mt-2 max-w-md">
            Your personal helper for smart farming. Ask questions, diagnose crop diseases, get fertilizer advice, and more.
        </p>
    </Card>
  );
}
