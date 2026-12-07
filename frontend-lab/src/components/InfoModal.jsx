import { Card } from './ui/Card.jsx';
import { Button } from './ui/Button.jsx';

export default function InfoModal({ onClose }) {
  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
      <Card className="max-w-md w-full flex flex-col gap-4 p-6 shadow-xl bg-surface">
        <div className="flex items-center justify-between border-b border-line pb-3">
          <h3 className="text-lg font-bold text-fg">Lazy Loaded Info Modal</h3>
          <button
            type="button"
            onClick={onClose}
            className="text-muted hover:text-fg font-bold text-lg"
            aria-label="Close modal"
          >
            &times;
          </button>
        </div>
        <p className="text-sm text-muted">
          This component was loaded on demand via a dynamic <code>import()</code> statement triggered by your button click. It was not bundled into the initial route chunk!
        </p>
        <div className="pt-2 flex justify-end">
          <Button variant="primary" onClick={onClose}>
            Got it
          </Button>
        </div>
      </Card>
    </div>
  );
}
