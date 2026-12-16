import { useEffect, useState } from 'react';
import { MessageSquare, X } from 'lucide-react';
import { AgentChat } from './AgentChat';

// Floating launcher. Hidden while the inline demo section is on screen.
export const AgentWidget = () => {
  const [open, setOpen] = useState(false);
  const [labVisible, setLabVisible] = useState(false);

  useEffect(() => {
    const lab = document.getElementById('agent');
    if (!lab) return;
    const io = new IntersectionObserver(([e]) => setLabVisible(e.isIntersecting), { threshold: 0.2 });
    io.observe(lab);
    return () => io.disconnect();
  }, []);

  if (labVisible && !open) return null;

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-3">
      {open && (
        <div className="flex h-[min(32rem,70vh)] w-[calc(100vw-2.5rem)] max-w-sm flex-col rounded-xl border border-border bg-card shadow-2xl shadow-black/50 fade-in">
          <div className="flex items-center justify-between border-b border-border px-4 py-3">
            <div>
              <p className="text-sm font-medium">Ask my agent</p>
              <p className="text-xs text-muted-foreground">Retrieves from my résumé, then answers with citations</p>
            </div>
            <button type="button" onClick={() => setOpen(false)} aria-label="Close" className="text-muted-foreground hover:text-foreground">
              <X size={16} />
            </button>
          </div>
          <AgentChat className="min-h-0 flex-1" onNavigate={() => setOpen(false)} />
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2.5 text-sm font-medium shadow-lg shadow-black/40 hover:border-primary transition-colors"
      >
        {open ? <X size={15} /> : <MessageSquare size={15} className="text-primary" />}
        {open ? 'Close' : 'Ask my agent'}
      </button>
    </div>
  );
};
