import { ArrowRight } from 'lucide-react';

interface HeaderProps {
  onOpenCatalog: () => void;
  onOpenChecklist: () => void;
}

export function Header({ onOpenCatalog, onOpenChecklist }: HeaderProps) {
  return (
    <header className="sticky top-0 z-40 bg-light-surface-container-lowest border-b border-light-outline-variant">
      <div className="max-w-7xl mx-auto grid grid-cols-2 lg:grid-cols-4 divide-x divide-light-outline-variant">
        <a
          href="#top"
          className="px-4 py-3.5 sm:p-4 flex items-center justify-between gap-2 min-w-0 hover:bg-light-surface transition-colors duration-150"
        >
          <span className="flex items-center gap-2 min-w-0">
            <span className="bg-light-on-surface text-light-surface-container-lowest px-2 py-1 font-mono-sm shrink-0">
              М15
            </span>
            <span className="font-title-md text-light-on-surface whitespace-nowrap shrink-0">
              МОДУЛЬ 15
            </span>
          </span>
          <span className="font-mono-sm text-light-primary hidden sm:inline whitespace-nowrap shrink-0">
            Эскроу 186-ФЗ
          </span>
        </a>

        <button
          type="button"
          onClick={onOpenCatalog}
          className="px-4 py-3.5 sm:p-4 font-mono-sm text-light-on-surface-variant hover:bg-light-surface-container-low hover:text-light-on-surface hidden lg:flex items-center text-left transition-colors duration-150 cursor-pointer whitespace-nowrap"
        >
          01 / Конфигуратор (15 моделей)
        </button>

        <a
          href="#veto"
          className="px-4 py-3.5 sm:p-4 font-mono-sm text-light-on-surface-variant hover:bg-light-surface-container-low hover:text-light-on-surface hidden lg:flex items-center transition-colors duration-150 whitespace-nowrap"
        >
          02 / Вето ОКК и приборы
        </a>

        <button
          type="button"
          onClick={onOpenChecklist}
          className="px-4 py-3.5 sm:p-4 bg-light-primary hover:bg-light-primary-container text-light-on-primary font-mono-sm flex items-center justify-between gap-2 transition-colors duration-150 cursor-pointer whitespace-nowrap"
        >
          <span className="truncate">Аудит участка (40 п.)</span>
          <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
        </button>
      </div>
    </header>
  );
}
