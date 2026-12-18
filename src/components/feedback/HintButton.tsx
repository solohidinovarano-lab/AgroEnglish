import { Lightbulb } from 'lucide-react';
import { Button } from '@/src/components/ui/Button';
import { useT } from '@/src/i18n';

export interface HintButtonProps {
  hintsUsed: number;
  maxHints?: number;
  disabled?: boolean;
  onRequestHint: () => void;
}

export function HintButton({
  hintsUsed,
  maxHints = 3,
  disabled = false,
  onRequestHint,
}: HintButtonProps) {
  const { t } = useT();
  const exhausted = hintsUsed >= maxHints;

  return (
    <Button
      variant="outline"
      size="sm"
      disabled={disabled || exhausted}
      onClick={onRequestHint}
      aria-label={t('quiz.hintButton')}
      icon={<Lightbulb className="h-4 w-4 text-amber-500" aria-hidden="true" />}
    >
      {t('quiz.hintButton')} ({hintsUsed}/{maxHints})
    </Button>
  );
}
