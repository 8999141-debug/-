import { useState } from 'react';
import { Check, RotateCcw, X } from 'lucide-react';
import { AUDIT_CHECKLIST } from '../data/catalog';

interface AuditChecklistModalProps {
  open: boolean;
  checkedKeys: Record<string, boolean>;
  onToggleKey: (key: string) => void;
  onResetAll: () => void;
  onClose: () => void;
}

export function AuditChecklistModal({
  open,
  checkedKeys,
  onToggleKey,
  onResetAll,
  onClose,
}: AuditChecklistModalProps) {
  const [activeCatId, setActiveCatId] = useState<string>(AUDIT_CHECKLIST[0].id);

  if (!open) return null;

  const activeCategory =
    AUDIT_CHECKLIST.find((cat) => cat.id === activeCatId) || AUDIT_CHECKLIST[0];

  const totalChecked = Object.values(checkedKeys).filter(Boolean).length;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/55 flex items-center justify-center p-3 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="checklist-modal-title"
      onClick={onClose}
    >
      <div
        className="bg-light-surface-container-lowest border border-light-outline-variant w-full max-w-3xl max-h-[88vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-4 sm:p-5 border-b border-light-outline-variant flex items-center justify-between gap-4 bg-light-surface">
          <div>
            <h2 id="checklist-modal-title" className="font-headline-md text-light-on-surface">
              Аудит участка по 40 пунктам
            </h2>
            <p className="font-mono-sm text-light-on-surface-variant mt-0.5 tabular-nums">
              Отмечено: {totalChecked} из 40 пунктов · Самопроверка перед выездом инженера
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Закрыть чек-лист"
            className="w-10 h-10 border border-light-outline-variant bg-light-surface-container-lowest hover:bg-light-on-surface hover:text-light-surface-container-lowest flex items-center justify-center transition-colors cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        {/* Category Tabs */}
        <div className="grid grid-cols-2 sm:grid-cols-4 border-b border-light-outline-variant bg-light-surface-container-low">
          {AUDIT_CHECKLIST.map((category, idx) => {
            const catChecked = category.items.filter(
              (_, i) => checkedKeys[`${category.id}-${i}`]
            ).length;
            const isActive = category.id === activeCatId;
            return (
              <button
                key={category.id}
                type="button"
                onClick={() => setActiveCatId(category.id)}
                className={`p-3 text-left transition-colors cursor-pointer ${
                  idx > 0 ? 'sm:border-l border-light-outline-variant' : ''
                } ${idx % 2 === 1 ? 'border-l sm:border-l border-light-outline-variant' : ''} ${
                  idx >= 2 ? 'border-t sm:border-t-0 border-light-outline-variant' : ''
                } ${
                  isActive
                    ? 'bg-light-on-surface text-light-surface-container-lowest'
                    : 'hover:bg-light-surface text-light-on-surface'
                }`}
              >
                <span
                  className={`font-mono-sm block tabular-nums ${
                    isActive ? 'text-light-surface-dim' : 'text-light-on-surface-variant'
                  }`}
                >
                  {catChecked}/10
                </span>
                <span className="font-title-md block truncate">{category.shortTitle}</span>
              </button>
            );
          })}
        </div>

        {/* Items */}
        <div className="overflow-y-auto flex-1 p-4 sm:p-5 bg-light-surface-container-lowest">
          <h3 className="font-title-lg text-light-on-surface mb-3">{activeCategory.title}</h3>
          <div className="flex flex-col divide-y divide-light-surface-container-high border-y border-light-outline-variant">
            {activeCategory.items.map((label, idx) => {
              const key = `${activeCategory.id}-${idx}`;
              const isChecked = Boolean(checkedKeys[key]);
              const globalNum =
                AUDIT_CHECKLIST.findIndex((c) => c.id === activeCategory.id) * 10 + idx + 1;
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => onToggleKey(key)}
                  className="py-3 px-2 flex items-center gap-3 text-left hover:bg-light-surface transition-colors cursor-pointer"
                >
                  <span
                    className={`w-5 h-5 border flex items-center justify-center shrink-0 transition-colors ${
                      isChecked
                        ? 'bg-success border-success text-white'
                        : 'border-light-outline-variant bg-light-surface-container-lowest'
                    }`}
                  >
                    {isChecked && <Check className="w-3.5 h-3.5 stroke-[2.5]" aria-hidden="true" />}
                  </span>
                  <span className="font-mono-sm text-light-on-surface-variant tabular-nums shrink-0 w-7">
                    {String(globalNum).padStart(2, '0')}.
                  </span>
                  <span
                    className={`font-body-sm ${
                      isChecked
                        ? 'text-light-on-surface-variant line-through'
                        : 'text-light-on-surface'
                    }`}
                  >
                    {label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-light-outline-variant bg-light-surface flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={onResetAll}
            className="inline-flex items-center gap-1.5 font-mono-sm text-light-on-surface-variant hover:text-veto transition-colors cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Сбросить отметки</span>
          </button>
          <a
            href="#audit"
            onClick={onClose}
            className="bg-light-primary hover:bg-light-primary-container text-light-on-primary px-5 py-2.5 font-mono-sm transition-colors"
          >
            Перейти к заявке на аудит
          </a>
        </div>
      </div>
    </div>
  );
}
