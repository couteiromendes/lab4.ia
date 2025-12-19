import { useEffect, useRef, useState } from "react";
import { Loader2 } from "lucide-react";

interface PreviewProps {
  appId: number;
  isLoading?: boolean;
}

export function Preview({ appId, isLoading = false }: PreviewProps) {
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    setIsReady(false);
    
    const timer = setTimeout(() => {
      if (iframeRef.current) {
        iframeRef.current.src = `/api/apps/${appId}/preview?t=${Date.now()}`;
      }
    }, 300);

    return () => clearTimeout(timer);
  }, [appId]);

  return (
    <div className="relative w-full h-full bg-gray-900 rounded-lg overflow-hidden border border-white/10">
      {(isLoading || !isReady) && (
        <div className="absolute inset-0 flex items-center justify-center bg-gray-900/50 backdrop-blur-sm z-50">
          <div className="flex flex-col items-center gap-3">
            <Loader2 className="w-8 h-8 animate-spin text-primary" />
            <p className="text-sm text-muted-foreground">Renderizando preview...</p>
          </div>
        </div>
      )}
      
      <iframe
        ref={iframeRef}
        className="w-full h-full border-none"
        title="App Preview"
        sandbox="allow-same-origin allow-scripts allow-forms allow-popups allow-storage"
        onLoad={() => setIsReady(true)}
      />
    </div>
  );
}
