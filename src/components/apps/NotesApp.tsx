import { useEffect } from 'react';
import { FileText } from 'lucide-react';
import { CONTENT, type FlagKey } from '@/data/janaos';

export default function NotesApp({ onFlag }: { onFlag: (key: FlagKey) => void }) {
  useEffect(() => {
    onFlag('notesOpened');
  }, [onFlag]);

  return (
    <div className="min-h-full p-6" dir="rtl">
      <div className="mb-4 flex items-center gap-2 border-b border-white/8 pb-3">
        <FileText size={14} className="text-amber-300" />
        <span className="text-[11px] font-medium tracking-wide text-slate-500">
          ملف نصي — للقراءة فقط
        </span>
      </div>
      <pre className="whitespace-pre-wrap font-sans text-[15px] leading-[2] text-slate-200">
        {CONTENT.NOTES_TEXT}
      </pre>
    </div>
  );
}
