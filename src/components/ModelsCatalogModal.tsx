import { useState } from 'react';
import { X, ArrowUpRight } from 'lucide-react';
import {
  ARCHITECTURAL_STYLES,
  SERIAL_MODELS,
  type SerialModel,
  type StyleId,
  formatRubles,
} from '../data/catalog';

interface ModelsCatalogModalProps {
  open: boolean;
  onClose: () => void;
  onPickModel: (model: SerialModel) => void;
}

export function ModelsCatalogModal({ open, onClose, onPickModel }: ModelsCatalogModalProps) {
  const [filterStyle, setFilterStyle] = useState<'all' | StyleId>('all');

  if (!open) return null;

  const filtered =
    filterStyle === 'all'
      ? SERIAL_MODELS
      : SERIAL_MODELS.filter((model) => model.styleId === filterStyle);

  const styleMap = Object.fromEntries(ARCHITECTURAL_STYLES.map((s) => [s.id, s]));

  return (
    <div
      className="fixed inset-0 z-50 bg-black/55 flex items-center justify-center p-3 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="catalog-modal-title"
      onClick={onClose}
    >
      <div
        className="bg-light-surface-container-lowest border border-light-outline-variant w-full max-w-5xl max-h-[88vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-4 sm:p-5 border-b border-light-outline-variant flex items-center justify-between gap-4 bg-light-surface">
          <div>
            <h2 id="catalog-modal-title" className="font-headline-md text-light-on-surface">
              Каталог 15 серийных моделей
            </h2>
            <p className="font-mono-sm text-light-on-surface-variant mt-0.5 tabular-nums">
              58–148 м² · 0 лестниц · Сборка от 75 дней · Эскроу 186-ФЗ
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Закрыть каталог"
            className="w-10 h-10 border border-light-outline-variant bg-light-surface-container-lowest hover:bg-light-on-surface hover:text-light-surface-container-lowest flex items-center justify-center transition-colors cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="px-4 sm:px-5 py-3 border-b border-light-outline-variant flex flex-wrap gap-1.5 bg-light-surface-container-low">
          <button
            type="button"
            onClick={() => setFilterStyle('all')}
            className={`px-3 py-1.5 border font-mono-sm transition-colors cursor-pointer whitespace-nowrap ${
              filterStyle === 'all'
                ? 'border-light-on-surface bg-light-on-surface text-light-surface-container-lowest'
                : 'border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface hover:bg-light-surface'
            }`}
          >
            Все стили (15)
          </button>
          {ARCHITECTURAL_STYLES.map((style) => {
            const count = SERIAL_MODELS.filter((m) => m.styleId === style.id).length;
            const active = filterStyle === style.id;
            return (
              <button
                key={style.id}
                type="button"
                onClick={() => setFilterStyle(style.id)}
                className={`px-3 py-1.5 border font-mono-sm transition-colors cursor-pointer whitespace-nowrap ${
                  active
                    ? 'border-light-on-surface bg-light-on-surface text-light-surface-container-lowest'
                    : 'border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface hover:bg-light-surface'
                }`}
              >
                {style.name} ({count})
              </button>
            );
          })}
        </div>

        <div className="overflow-y-auto flex-1">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 bg-light-surface-container-lowest">
            {filtered.map((model) => {
              const style = styleMap[model.styleId];
              return (
                <button
                  key={model.code}
                  type="button"
                  onClick={() => {
                    onPickModel(model);
                    onClose();
                  }}
                  className="p-4 border-b border-r border-light-outline-variant text-left hover:bg-light-surface transition-colors flex flex-col justify-between gap-3 cursor-pointer group"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <span className="font-mono-sm text-light-primary block">{model.code}</span>
                      <span className="font-title-lg text-light-on-surface block mt-0.5">
                        {model.name}
                      </span>
                    </div>
                    <ArrowUpRight
                      className="w-4 h-4 text-light-on-surface-variant group-hover:text-light-primary transition-colors shrink-0 mt-1"
                      aria-hidden="true"
                    />
                  </div>

                  <div className="font-body-sm text-light-on-surface-variant tabular-nums">
                    {style?.name} · {model.exactArea} м² · {model.bedrooms} сп. · {model.bathrooms}{' '}
                    с/у · терраса {model.terraceArea} м²
                  </div>

                  <div className="flex items-baseline justify-between gap-2 border-t border-light-surface-container-high pt-2.5 font-mono-sm">
                    <span className="text-light-on-surface-variant tabular-nums">
                      {model.buildDays} дней
                    </span>
                    <span className="text-light-on-surface tabular-nums">
                      {formatRubles(model.priceBase)}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
