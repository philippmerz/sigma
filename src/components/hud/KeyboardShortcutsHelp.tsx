/**
 * KeyboardShortcutsHelp - Shows available keyboard shortcuts.
 */

import { memo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const SHORTCUTS = [
  { keys: ['↑', 'W', 'K'], action: 'Go to parent' },
  { keys: ['↓', 'S', 'J'], action: 'Go to counter-argument' },
  { keys: ['←', 'A', 'H'], action: 'Previous sibling' },
  { keys: ['→', 'D', 'L'], action: 'Next sibling' },
  { keys: ['Scroll'], action: 'Navigate up/down' },
  { keys: ['G'], action: 'Toggle Graph/Reel view' },
  { keys: ['Esc'], action: 'Return to Reel view' },
  { keys: ['?'], action: 'Toggle help' },
];

export const KeyboardShortcutsHelp = memo(() => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      {/* Help Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-4 right-4 z-30 p-2 rounded-lg bg-neutral-900/80 backdrop-blur-sm border border-neutral-800 text-neutral-500 hover:text-neutral-300 transition-colors"
        title="Keyboard shortcuts"
      >
        <span className="text-sm font-mono">?</span>
      </button>

      {/* Help Panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            transition={{ duration: 0.2 }}
            className="fixed bottom-14 right-4 z-30 p-4 rounded-lg bg-neutral-900 border border-neutral-800 shadow-xl"
          >
            <h3 className="text-sm font-medium text-neutral-300 mb-3">Keyboard Shortcuts</h3>
            <div className="space-y-2">
              {SHORTCUTS.map(({ keys, action }) => (
                <div key={action} className="flex items-center justify-between gap-8">
                  <div className="flex gap-1">
                    {keys.map(key => (
                      <kbd
                        key={key}
                        className="px-1.5 py-0.5 text-xs font-mono bg-neutral-800 border border-neutral-700 rounded text-neutral-400"
                      >
                        {key}
                      </kbd>
                    ))}
                  </div>
                  <span className="text-xs text-neutral-500">{action}</span>
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
});

KeyboardShortcutsHelp.displayName = 'KeyboardShortcutsHelp';
