import { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import MatchingForm from './MatchingForm';

const POPUP_STORAGE_KEY = 'gm_popup_shown';

export default function PopupForm() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (sessionStorage.getItem(POPUP_STORAGE_KEY)) return;

    const timer = setTimeout(() => {
      setVisible(true);
      sessionStorage.setItem(POPUP_STORAGE_KEY, '1');
    }, 30000);

    return () => clearTimeout(timer);
  }, []);

  if (!visible) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={() => setVisible(false)}
      />
      <div className="relative w-full max-w-lg max-h-[90vh] overflow-y-auto animate-in">
        <button
          onClick={() => setVisible(false)}
          className="absolute top-4 right-4 z-10 w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center hover:bg-gray-200 transition-colors"
          aria-label="Close"
        >
          <X className="w-4 h-4 text-gray-600" />
        </button>
        <MatchingForm compact />
      </div>
    </div>
  );
}
