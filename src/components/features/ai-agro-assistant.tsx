import { Bot } from 'lucide-react';
import { DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import CropDoctor from './crop-doctor';

export default function AiAgroAssistant() {
  return (
    <div className="max-h-[85vh] overflow-y-auto">
      <DialogHeader className="p-6 border-b border-white/10 sticky top-0 bg-background/80 backdrop-blur-lg z-10">
        <div className="flex items-center gap-4">
          <Bot className="w-8 h-8 text-accent" />
          <div>
            <DialogTitle className="text-2xl font-headline text-accent">KrishiBot - AI Agro Assistant</DialogTitle>
            <DialogDescription>Your smart farming companion.</DialogDescription>
          </div>
        </div>
      </DialogHeader>
      <div className="p-6">
        <CropDoctor />
      </div>
    </div>
  );
}
