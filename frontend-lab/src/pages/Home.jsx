import { useEffect, useState } from 'react';
import { Card } from '../components/ui/Card.jsx';
import { Button } from '../components/ui/Button.jsx';
import { Link } from 'react-router-dom';

export default function Home() {
  const [width, setWidth] = useState(
    typeof window !== 'undefined' ? window.innerWidth : 1200
  );
  const [ModalComponent, setModalComponent] = useState(null);
  const [isLoadingModal, setIsLoadingModal] = useState(false);

  useEffect(() => {
    const handleResize = () => setWidth(window.innerWidth);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Moodle Part B: Lazy-load non-route piece via dynamic import() on click
  const handleOpenLazyModal = async () => {
    setIsLoadingModal(true);
    try {
      const module = await import('../components/InfoModal.jsx');
      setModalComponent(() => module.default);
    } catch (err) {
      console.error('Failed to load modal dynamically:', err);
    } finally {
      setIsLoadingModal(false);
    }
  };

  return (
    <div className="flex flex-col gap-8">
      {/* Hero section */}
      <section className="flex flex-col md:flex-row items-center justify-between gap-6 rounded-card border border-line bg-surface p-6 md:p-10 shadow-sm">
        <div className="flex flex-col gap-4">
          <span className="text-sm font-semibold text-primary">Assignment 1.5 &bull; Build Tools &amp; Code Splitting</span>
          <h1 className="text-3xl md:text-5xl font-bold tracking-tight text-fg">
            Optimized Frontend Lab
          </h1>
          <p className="text-muted text-base md:text-lg max-w-xl">
            Configured with route-level code splitting via <code>React.lazy</code>, vendor chunk separation, hover prefetching, and bundle size analysis.
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <Button as={Link} to="/users" variant="primary">
              Browse Users Directory
            </Button>
            <Button variant="ghost" onClick={handleOpenLazyModal} disabled={isLoadingModal}>
              {isLoadingModal ? 'Loading Chunk…' : 'Open Lazy Modal'}
            </Button>
            <span className="text-xs font-mono text-muted border border-line rounded px-2.5 py-1.5 bg-bg">
              Viewport: {width}px
            </span>
          </div>
        </div>
      </section>

      {/* Render lazy-loaded non-route modal when imported */}
      {ModalComponent && (
        <ModalComponent onClose={() => setModalComponent(null)} />
      )}

      {/* 3-feature grid */}
      <section className="grid grid-cols-[repeat(auto-fit,minmax(16rem,1fr))] gap-4">
        <Card className="flex flex-col gap-2">
          <h3 className="font-semibold text-lg text-fg">Route-Level Splitting</h3>
          <p className="text-sm text-muted">
            Each page route is split into its own lazy chunk using <code>React.lazy()</code> and served inside a top-level <code>&lt;Suspense&gt;</code> boundary.
          </p>
        </Card>
        <Card className="flex flex-col gap-2">
          <h3 className="font-semibold text-lg text-fg">Vendor Separation</h3>
          <p className="text-sm text-muted">
            Separates <code>react-vendor</code> and <code>query</code> chunks via Rollup <code>manualChunks</code> for optimal browser caching.
          </p>
        </Card>
        <Card className="flex flex-col gap-2">
          <h3 className="font-semibold text-lg text-fg">Visualizer &amp; Budgets</h3>
          <p className="text-sm text-muted">
            Generates <code>dist/stats.html</code> interactive treemap and enforces strict bundle budgets to prevent bundle bloat.
          </p>
        </Card>
      </section>
    </div>
  );
}
