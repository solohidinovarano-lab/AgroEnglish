import { useEffect, useState } from 'react';
import { Check, NotebookPen } from 'lucide-react';
import { Button } from '@/src/components/ui/Button';
import { Card } from '@/src/components/ui/Card';
import { Textarea } from '@/src/components/ui/Textarea';
import { lessonRepo } from '@/src/services/repositories';
import { useAuthStore } from '@/src/store/useAuthStore';

export function LessonNotes({ lessonId }: { lessonId: string }) {
  const user = useAuthStore((s) => s.getCurrentUser());
  const [noteText, setNoteText] = useState('');
  const [easyPart, setEasyPart] = useState('');
  const [difficultPart, setDifficultPart] = useState('');
  const [nextAction, setNextAction] = useState('');
  const [confidence, setConfidence] = useState<1 | 2 | 3 | 4 | 5>(4);
  const [savedNotice, setSavedNotice] = useState(false);

  useEffect(() => {
    if (!user) return;
    let active = true;
    void (async () => {
      const notes = await lessonRepo.getNotes(user.id);
      const refls = await lessonRepo.getReflections(user.id);
      const note = notes.find((n) => n.lessonId === lessonId);
      const refl = refls.find((r) => r.lessonId === lessonId);
      if (!active) return;
      if (note) setNoteText(note.text);
      if (refl) {
        setEasyPart(refl.easyPart);
        setDifficultPart(refl.difficultPart);
        setNextAction(refl.nextAction);
        setConfidence(refl.confidence);
      }
    })();
    return () => {
      active = false;
    };
  }, [lessonId, user]);

  const handleSave = async () => {
    if (!user) return;
    await lessonRepo.saveNote({
      lessonId,
      userId: user.id,
      text: noteText,
      updatedAt: new Date().toISOString(),
    });
    await lessonRepo.saveReflection({
      lessonId,
      userId: user.id,
      easyPart,
      difficultPart,
      nextAction,
      confidence,
      updatedAt: new Date().toISOString(),
    });
    setSavedNotice(true);
    window.setTimeout(() => setSavedNotice(false), 2000);
  };

  return (
    <Card className="space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <NotebookPen className="h-5 w-5 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
          <h3 className="text-base font-bold text-slate-900 dark:text-white">
            Engineering Notes & Self-Reflection
          </h3>
        </div>
        <Button size="sm" onClick={() => void handleSave()} icon={savedNotice ? <Check className="h-4 w-4" /> : undefined}>
          {savedNotice ? 'Saved' : 'Save Notes'}
        </Button>
      </div>

      <Textarea
        label="Personal Workshop & Grammar Notes"
        value={noteText}
        onChange={(e) => setNoteText(e.target.value)}
        placeholder="Write formulas, part translations, or grammar reminders here..."
        rows={3}
      />

      <div className="grid gap-3 sm:grid-cols-3">
        <Textarea
          label="1. What felt clear today?"
          value={easyPart}
          onChange={(e) => setEasyPart(e.target.value)}
          rows={2}
        />
        <Textarea
          label="2. What still needs review?"
          value={difficultPart}
          onChange={(e) => setDifficultPart(e.target.value)}
          rows={2}
        />
        <Textarea
          label="3. Next practice step"
          value={nextAction}
          onChange={(e) => setNextAction(e.target.value)}
          rows={2}
        />
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <span className="text-xs font-semibold text-slate-600 dark:text-slate-300">
          Topic Confidence (1–5):
        </span>
        <div className="flex gap-1.5">
          {([1, 2, 3, 4, 5] as const).map((lvl) => (
            <button
              key={lvl}
              type="button"
              onClick={() => setConfidence(lvl)}
              className={`min-h-[38px] min-w-[38px] rounded-xl border text-xs font-bold tabular-nums ${
                confidence === lvl
                  ? 'border-emerald-600 bg-emerald-600 text-white'
                  : 'border-slate-200 bg-white text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200'
              }`}
            >
              {lvl}
            </button>
          ))}
        </div>
      </div>
    </Card>
  );
}
