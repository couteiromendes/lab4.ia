import { useParams, useLocation } from "wouter";
import { useApp } from "@/hooks/use-apps";
import { Sidebar } from "@/components/Sidebar";
import { Preview } from "@/components/Preview";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { motion } from "framer-motion";
import { ArrowLeft, Copy, Share2, Check, Code2, Eye } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useState } from "react";

export default function AppView() {
  const { id } = useParams();
  const [, setLocation] = useLocation();
  const { data: app, isLoading, error } = useApp(Number(id));
  const { toast } = useToast();
  const [copied, setCopied] = useState(false);
  const [activeTab, setActiveTab] = useState<"preview" | "description">("preview");
  
  if (error || (!isLoading && !app)) {
    return (
      <div className="flex h-screen bg-background text-foreground">
        <Sidebar />
        <main className="flex-1 ml-80 flex items-center justify-center">
          <div className="text-center space-y-4">
            <h2 className="text-2xl font-bold font-display">App not found</h2>
            <Button onClick={() => setLocation("/")} variant="outline">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Home
            </Button>
          </div>
        </main>
      </div>
    );
  }

  const handleCopy = () => {
    if (app?.response) {
      navigator.clipboard.writeText(app.response);
      setCopied(true);
      toast({ title: "Copied to clipboard" });
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="flex h-screen bg-background text-foreground overflow-hidden font-sans">
      <Sidebar />
      
      <main className="flex-1 ml-80 flex flex-col h-full relative">
        {/* Header */}
        <div className="h-16 border-b border-border/50 bg-background/80 backdrop-blur-md flex items-center justify-between px-8 z-10 sticky top-0">
          <div className="flex items-center gap-4 min-w-0">
            {isLoading ? (
              <Skeleton className="h-6 w-48 rounded" />
            ) : (
              <h1 className="text-lg font-medium truncate font-display" title={app?.prompt}>
                {app?.prompt}
              </h1>
            )}
          </div>
          
          <div className="flex items-center gap-2">
            <Button 
              variant="ghost" 
              size="sm" 
              className="text-muted-foreground hover:text-foreground"
              onClick={handleCopy}
            >
              {copied ? <Check className="w-4 h-4 mr-2" /> : <Copy className="w-4 h-4 mr-2" />}
              {copied ? "Copied" : "Copy Code"}
            </Button>
            <Button 
              variant="outline" 
              size="sm"
              className="border-primary/20 hover:bg-primary/5 hover:border-primary/40 text-primary"
            >
              <Share2 className="w-4 h-4 mr-2" />
              Share
            </Button>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="h-12 border-b border-border/50 bg-background/50 flex items-center px-8 gap-4 sticky top-16 z-10">
          <button
            onClick={() => setActiveTab("preview")}
            className={`flex items-center gap-2 px-4 py-2 text-sm font-medium transition-all ${
              activeTab === "preview"
                ? "text-primary border-b-2 border-primary"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            <Eye className="w-4 h-4" />
            Preview
          </button>
          <button
            onClick={() => setActiveTab("description")}
            className={`flex items-center gap-2 px-4 py-2 text-sm font-medium transition-all ${
              activeTab === "description"
                ? "text-primary border-b-2 border-primary"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            <Code2 className="w-4 h-4" />
            Description
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-hidden">
          {activeTab === "preview" ? (
            <div className="w-full h-full p-6 overflow-auto bg-background/30">
              {isLoading ? (
                <div className="w-full h-full flex items-center justify-center">
                  <div className="space-y-4 text-center">
                    <Skeleton className="h-96 w-full rounded-xl" />
                    <Skeleton className="h-4 w-3/4 mx-auto rounded" />
                  </div>
                </div>
              ) : app?.id ? (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.4 }}
                  className="w-full h-full"
                >
                  <Preview appId={app.id} isLoading={isLoading} />
                </motion.div>
              ) : null}
            </div>
          ) : (
            <div className="w-full h-full overflow-y-auto">
              <div className="max-w-4xl mx-auto px-8 py-10">
                {isLoading ? (
                  <div className="space-y-8 animate-pulse">
                    <div className="space-y-4">
                      <Skeleton className="h-10 w-3/4 rounded-lg" />
                      <Skeleton className="h-4 w-full rounded" />
                      <Skeleton className="h-4 w-5/6 rounded" />
                      <Skeleton className="h-4 w-4/6 rounded" />
                    </div>
                  </div>
                ) : (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4 }}
                  >
                    <div className="bg-card/30 rounded-2xl p-8 border border-white/5 shadow-2xl backdrop-blur-sm">
                      <h2 className="text-2xl font-bold mb-6 text-primary">Descrição do App</h2>
                      <div className="prose prose-invert max-w-none">
                        <p className="text-muted-foreground leading-relaxed whitespace-pre-wrap">
                          {app?.response}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                )}
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
