import { useState } from 'react';
import { ChevronDown, ChevronUp, Grid2x2 } from 'lucide-react';
import {
  ARCHITECTURAL_STYLES,
  HOUSE_SIZES,
  INTERIOR_CAPSULES,
  type ArchitecturalStyle,
  type HouseSize,
  type InteriorCapsule,
  type SizeArea,
  type StyleId,
  type TierId,
  formatRubles,
} from '../data/catalog';
import { SwissImage } from './SwissImage';

interface ConfiguratorSectionProps {
  selectedStyleId: StyleId;
  selectedSizeArea: SizeArea;
  selectedTier: TierId;
  selectedCapsuleId: string;
  downPaymentPct: number;
  annualRatePct: number;
  termYears: number;
  totalPrice: number;
  monthlyPayment: number;
  onSelectStyle: (styleId: StyleId) => void;
  onSelectSize: (area: SizeArea) => void;
  onSelectTier: (tier: TierId) => void;
  onSelectCapsule: (capsuleId: string) => void;
  onChangeDownPayment: (pct: number) => void;
  onChangeRate: (rate: number) => void;
  onChangeTerm: (years: number) => void;
  onOpenCatalog: () => void;
}

const RATE_PRESETS = [
  { label: 'Семейная', rate: 6 },
  { label: 'ИТ-ипотека', rate: 6 },
  { label: 'Базовая', rate: 18 },
] as const;

export function ConfiguratorSection({
  selectedStyleId,
  selectedSizeArea,
  selectedTier,
  selectedCapsuleId,
  downPaymentPct,
  annualRatePct,
  termYears,
  totalPrice,
  monthlyPayment,
  onSelectStyle,
  onSelectSize,
  onSelectTier,
  onSelectCapsule,
  onChangeDownPayment,
  onChangeRate,
  onChangeTerm,
  onOpenCatalog,
}: ConfiguratorSectionProps) {
  const [mortgageOpen, setMortgageOpen] = useState(false);
  const [selectedProgram, setSelectedProgram] = useState<'Семейная' | 'ИТ-ипотека' | 'Базовая'>(
    'Семейная'
  );

  const activeStyle: ArchitecturalStyle =
    ARCHITECTURAL_STYLES.find((s) => s.id === selectedStyleId) || ARCHITECTURAL_STYLES[1];
  const activeSize: HouseSize =
    HOUSE_SIZES.find((s) => s.area === selectedSizeArea) || HOUSE_SIZES[1];
  const activeCapsule: InteriorCapsule =
    INTERIOR_CAPSULES.find((c) => c.id === selectedCapsuleId) || INTERIOR_CAPSULES[0];

  const tierLabel = selectedTier === 'prefinished' ? 'Предчистовая' : 'Под ключ';
  const loanAmount = Math.round(totalPrice * (1 - downPaymentPct / 100));

  return (
    <section
      id="configurator"
      className="grid grid-cols-1 lg:grid-cols-12 border-b border-light-outline-variant"
    >
      {/* Left 7 Cols: Visual Stage & 4-Style Matrix */}
      <div className="lg:col-span-7 border-b lg:border-b-0 lg:border-r border-light-outline-variant flex flex-col">
        <div className="p-5 sm:p-6 border-b border-light-outline-variant flex flex-wrap items-center justify-between gap-3 bg-light-surface">
          <div className="flex items-center gap-3 min-w-0">
            <h2 className="font-headline-md text-light-on-surface">
              01 · Конфигуратор 15 моделей
            </h2>
            <button
              type="button"
              onClick={onOpenCatalog}
              className="hidden sm:inline-flex items-center gap-1.5 font-mono-sm text-light-on-surface-variant hover:text-light-primary border border-light-outline-variant bg-light-surface-container-lowest px-2.5 py-1 transition-colors duration-150 cursor-pointer whitespace-nowrap"
            >
              <Grid2x2 className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Каталог 15</span>
            </button>
          </div>
          <span className="font-mono-sm text-light-primary bg-light-surface-variant px-2.5 py-1 tabular-nums whitespace-nowrap">
            {activeSize.area} м² · {tierLabel}
          </span>
        </div>

        <div className="bg-light-surface-container-low relative flex-1 min-h-[300px] sm:min-h-[380px] lg:min-h-[420px]">
          <SwissImage
            key={activeStyle.id}
            src={activeStyle.image}
            alt={activeStyle.alt}
            fallbackTitle={`${activeStyle.name} · ${activeSize.area} м²`}
            className="w-full h-full object-cover transition-opacity duration-200"
          />
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent px-5 pb-4 pt-12 flex flex-wrap items-end justify-between gap-3 text-white">
            <div className="max-w-md">
              <div className="font-mono-sm text-white/80">
                {activeStyle.name} · {activeSize.footprint} · Потолок {activeSize.ceiling}
              </div>
              <p className="font-body-sm text-white/95 mt-0.5">{activeStyle.note}</p>
            </div>
            <div className="font-mono-sm text-white/90 text-right hidden sm:block">
              <div>{activeStyle.roofSpec}</div>
              <div>{activeStyle.glazingSpec}</div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 border-t border-light-outline-variant">
          {ARCHITECTURAL_STYLES.map((style, idx) => {
            const isActive = style.id === selectedStyleId;
            return (
              <button
                key={style.id}
                type="button"
                onClick={() => onSelectStyle(style.id)}
                className={`p-4 text-left transition-colors duration-150 cursor-pointer ${
                  idx % 2 === 1 ? 'border-l border-light-outline-variant' : ''
                } ${idx >= 2 ? 'border-t sm:border-t-0 border-light-outline-variant' : ''} ${
                  idx === 2 ? 'sm:border-l' : ''
                } ${
                  isActive
                    ? 'bg-light-on-surface text-light-surface-container-lowest'
                    : 'bg-light-surface-container-lowest text-light-on-surface hover:bg-light-surface'
                }`}
              >
                <span
                  className={`font-mono-sm block ${
                    isActive ? 'text-light-surface-dim' : 'text-light-on-surface-variant'
                  }`}
                >
                  {style.code}
                </span>
                <span
                  className={`font-title-md block mt-0.5 whitespace-nowrap ${
                    isActive ? 'text-light-surface-container-lowest' : 'text-light-on-surface'
                  }`}
                >
                  {style.name}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Right 5 Cols: Size, Tier & Live 6% Mortgage */}
      <div className="lg:col-span-5 p-5 sm:p-6 flex flex-col justify-between gap-6 bg-light-surface">
        <div className="flex flex-col gap-5">
          {/* Step 1: Size */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="font-mono-sm text-light-on-surface-variant">
                Шаг 1 · Площадь (4 типоразмера)
              </span>
              <span className="font-mono-sm text-light-on-surface tabular-nums">
                {activeSize.bedrooms} · {activeSize.bathrooms} с/у
              </span>
            </div>
            <div className="grid grid-cols-4 gap-1">
              {HOUSE_SIZES.map((size) => {
                const isActive = size.area === selectedSizeArea;
                return (
                  <button
                    key={size.area}
                    type="button"
                    onClick={() => onSelectSize(size.area)}
                    className={`py-2.5 border border-light-outline-variant font-mono-sm tabular-nums transition-colors duration-150 cursor-pointer whitespace-nowrap ${
                      isActive
                        ? 'bg-light-primary text-light-on-primary'
                        : 'bg-light-surface-container-lowest text-light-on-surface hover:bg-light-surface-container-low'
                    }`}
                  >
                    {size.area} м²
                  </button>
                );
              })}
            </div>
          </div>

          {/* Step 2: Tier */}
          <div>
            <span className="font-mono-sm text-light-on-surface-variant block mb-2">
              Шаг 2 · Комплектация (без «пустых коробок»)
            </span>
            <div className="grid grid-cols-1 gap-1.5">
              <button
                type="button"
                onClick={() => onSelectTier('prefinished')}
                className={`p-4 border text-left flex items-center justify-between gap-3 transition-colors duration-150 cursor-pointer ${
                  selectedTier === 'prefinished'
                    ? 'border-light-primary bg-light-surface-container-lowest'
                    : 'border-light-outline-variant bg-light-surface-container-lowest hover:bg-light-surface-container-low'
                }`}
              >
                <div className="min-w-0">
                  <span className="font-title-md text-light-on-surface block">
                    Предчистовая · стены под покраску
                  </span>
                  <span className="font-body-sm text-light-on-surface-variant block mt-0.5">
                    Скрытая инженерия, стальные трубы, опрессовка
                  </span>
                </div>
                <span className="font-mono-sm text-light-primary shrink-0 whitespace-nowrap">
                  База
                </span>
              </button>

              <button
                type="button"
                onClick={() => onSelectTier('turnkey')}
                className={`p-4 border text-left flex items-center justify-between gap-3 transition-colors duration-150 cursor-pointer ${
                  selectedTier === 'turnkey'
                    ? 'border-light-primary bg-light-surface-container-lowest'
                    : 'border-light-outline-variant bg-light-surface-container-lowest hover:bg-light-surface-container-low'
                }`}
              >
                <div className="min-w-0">
                  <span className="font-title-md text-light-on-surface block">
                    Под ключ · 1 из 4 капсул дизайна
                  </span>
                  <span className="font-body-sm text-light-on-surface-variant block mt-0.5">
                    Сканди Лён, Нордик Графит, Тёплый Дуб, Минимал Стоун
                  </span>
                </div>
                <span className="font-mono-sm text-light-secondary tabular-nums shrink-0 whitespace-nowrap">
                  +{formatRubles(activeSize.turnkeyAdd)}
                </span>
              </button>
            </div>

            {selectedTier === 'turnkey' && (
              <div className="mt-2.5 border border-light-outline-variant bg-light-surface-container-lowest p-3">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-mono-sm text-light-on-surface-variant">
                    Капсула интерьера
                  </span>
                  <span className="font-mono-sm text-light-on-surface">{activeCapsule.name}</span>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-1">
                  {INTERIOR_CAPSULES.map((capsule) => {
                    const isSelected = capsule.id === selectedCapsuleId;
                    return (
                      <button
                        key={capsule.id}
                        type="button"
                        onClick={() => onSelectCapsule(capsule.id)}
                        className={`p-2 border text-left transition-colors duration-150 cursor-pointer ${
                          isSelected
                            ? 'border-light-on-surface bg-light-surface-container-low'
                            : 'border-light-surface-container-high hover:border-light-outline'
                        }`}
                      >
                        <div className="flex gap-0.5 mb-1.5">
                          {capsule.palette.map((hex) => (
                            <span
                              key={hex}
                              className="h-3 flex-1 border border-black/15"
                              style={{ backgroundColor: hex }}
                              aria-hidden="true"
                            />
                          ))}
                        </div>
                        <span className="font-mono-sm text-[11px] leading-tight text-light-on-surface block truncate">
                          {capsule.name}
                        </span>
                      </button>
                    );
                  })}
                </div>
                <p className="font-body-sm text-light-on-surface-variant mt-2">
                  {activeCapsule.summary}
                </p>
              </div>
            )}
          </div>

          {/* Live Escrow & Mortgage Card */}
          <div className="bg-light-surface-container-lowest border border-light-outline-variant p-4 flex flex-col gap-2.5">
            <div className="flex items-center justify-between gap-3">
              <span className="font-mono-sm text-light-on-surface-variant">
                СМЕТА ПО ЭСКРОУ 186-ФЗ
              </span>
              <span className="font-headline-md font-mono text-light-on-surface tabular-nums whitespace-nowrap">
                {formatRubles(totalPrice)}
              </span>
            </div>

            <div className="flex items-center justify-between gap-3 border-t border-light-surface-container pt-2.5">
              <span className="font-mono-sm text-light-on-surface-variant">
                {annualRatePct === 6 ? 'СЕМЕЙНАЯ / ИТ-ИПОТЕКА 6%' : `БАЗОВАЯ СТАВКА ${annualRatePct}%`}
              </span>
              <span className="font-title-lg font-mono text-light-primary tabular-nums whitespace-nowrap">
                {formatRubles(monthlyPayment)}/мес
              </span>
            </div>

            <div className="flex items-center justify-between gap-2 pt-0.5">
              <span className="font-body-sm text-light-on-surface-variant">
                Сбер · ВТБ · ДОМ.РФ · Альфа-Банк
              </span>
              <button
                type="button"
                onClick={() => setMortgageOpen((prev) => !prev)}
                className="inline-flex items-center gap-1 font-mono-sm text-light-on-surface-variant hover:text-light-primary transition-colors cursor-pointer whitespace-nowrap"
              >
                <span>Параметры</span>
                {mortgageOpen ? (
                  <ChevronUp className="w-3.5 h-3.5" aria-hidden="true" />
                ) : (
                  <ChevronDown className="w-3.5 h-3.5" aria-hidden="true" />
                )}
              </button>
            </div>

            {mortgageOpen && (
              <div className="border-t border-light-surface-container pt-3 mt-1 flex flex-col gap-3">
                <div className="grid grid-cols-3 gap-1">
                  {RATE_PRESETS.map((preset) => {
                    const isExact = selectedProgram === preset.label;
                    return (
                      <button
                        key={preset.label}
                        type="button"
                        onClick={() => {
                          setSelectedProgram(preset.label);
                          onChangeRate(preset.rate);
                        }}
                        className={`py-1.5 px-1.5 border font-mono-sm text-[11px] transition-colors cursor-pointer whitespace-nowrap truncate ${
                          isExact
                            ? 'border-light-primary bg-light-surface-variant text-light-primary'
                            : 'border-light-surface-container-high text-light-on-surface-variant hover:border-light-outline-variant'
                        }`}
                      >
                        {preset.label} {preset.rate}%
                      </button>
                    );
                  })}
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <label className="flex flex-col gap-1">
                    <span className="font-mono-sm text-light-on-surface-variant tabular-nums">
                      Взнос: {downPaymentPct}%
                    </span>
                    <input
                      type="range"
                      min={20}
                      max={60}
                      step={5}
                      value={downPaymentPct}
                      onChange={(e) => onChangeDownPayment(Number(e.target.value))}
                      className="accent-[#0038A8] w-full cursor-pointer"
                    />
                  </label>
                  <label className="flex flex-col gap-1">
                    <span className="font-mono-sm text-light-on-surface-variant tabular-nums">
                      Срок: {termYears} лет
                    </span>
                    <input
                      type="range"
                      min={10}
                      max={30}
                      step={5}
                      value={termYears}
                      onChange={(e) => onChangeTerm(Number(e.target.value))}
                      className="accent-[#0038A8] w-full cursor-pointer"
                    />
                  </label>
                </div>
                <div className="flex items-center justify-between font-mono-sm text-light-on-surface-variant">
                  <span>Сумма кредита</span>
                  <span className="text-light-on-surface tabular-nums">
                    {formatRubles(loanAmount)}
                  </span>
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <a
            href="#audit"
            className="w-full bg-light-primary hover:bg-light-primary-container text-light-on-primary py-3.5 px-4 text-center font-mono-sm transition-colors duration-150 block"
          >
            Заказать аудит участка (40 пунктов)
          </a>
          <button
            type="button"
            onClick={onOpenCatalog}
            className="sm:hidden w-full border border-light-outline-variant bg-light-surface-container-lowest py-2.5 text-center font-mono-sm text-light-on-surface cursor-pointer"
          >
            Смотреть все 15 моделей (58–148 м²)
          </button>
        </div>
      </div>
    </section>
  );
}
