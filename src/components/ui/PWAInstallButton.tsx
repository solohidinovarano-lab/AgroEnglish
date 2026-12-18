import { useState } from 'react';
import { Download } from 'lucide-react';
import { usePWAInstall } from '@/src/hooks/usePWAInstall';
import { useT } from '@/src/i18n';
import { Button } from './Button';
import { Modal } from './Modal';

export function PWAInstallButton() {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showIOSGuide, setShowIOSGuide] = useState(false);
  const { t } = useT();

  if (isInstalled) return null;

  if (isInstallable) {
    return (
      <Button
        variant="outline"
        size="sm"
        onClick={() => void install()}
        icon={<Download className="h-4 w-4" aria-hidden="true" />}
      >
        {t('common.installApp')}
      </Button>
    );
  }

  if (isIOS) {
    return (
      <>
        <Button
          variant="outline"
          size="sm"
          onClick={() => setShowIOSGuide(true)}
          icon={<Download className="h-4 w-4" aria-hidden="true" />}
        >
          {t('common.installApp')}
        </Button>
        <Modal
          open={showIOSGuide}
          onClose={() => setShowIOSGuide(false)}
          title={t('common.installIosTitle')}
          maxWidth="sm"
        >
          <ol className="list-decimal space-y-2 pl-5 text-sm text-slate-700 dark:text-slate-300">
            <li>{t('common.installIosStep1')}</li>
            <li>{t('common.installIosStep2')}</li>
          </ol>
        </Modal>
      </>
    );
  }

  return null;
}
