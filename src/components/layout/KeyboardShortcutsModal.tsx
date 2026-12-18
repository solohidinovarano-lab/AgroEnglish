import { Modal } from '@/src/components/ui/Modal';
import { useT } from '@/src/i18n';

const SHORTCUTS = [
  { keys: 'g → d', desc: 'Go to Dashboard' },
  { keys: 'g → l', desc: 'Go to Course / Learn' },
  { keys: 'h', desc: 'Show next Hint during quiz' },
  { keys: 'n', desc: 'Next question / slide' },
  { keys: 'Enter', desc: 'Submit answer' },
  { keys: 'Esc', desc: 'Close dialog or menu' },
  { keys: '← / →', desc: 'Navigate slides, tabs, or games' },
  { keys: '?', desc: 'Open this shortcuts guide' },
];

export function KeyboardShortcutsModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const { t } = useT();
  return (
    <Modal open={open} onClose={onClose} title={t('common.shortcutsTitle')} maxWidth="sm">
      <div className="divide-y divide-slate-200 dark:divide-slate-800">
        {SHORTCUTS.map((s) => (
          <div key={s.keys} className="flex items-center justify-between py-2.5 text-sm">
            <span className="text-slate-700 dark:text-slate-300">{s.desc}</span>
            <kbd className="rounded-lg border border-slate-300 bg-slate-100 px-2.5 py-1 font-mono text-xs font-semibold text-slate-800 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200">
              {s.keys}
            </kbd>
          </div>
        ))}
      </div>
    </Modal>
  );
}
