import { useState, type FormEvent } from 'react';
import { Check, ClipboardList } from 'lucide-react';
import {
  INSPECTION_INSTRUMENTS,
  type AuditRequestRecord,
  type LedgerLine,
  type SizeArea,
  formatRubles,
} from '../data/catalog';

interface VetoAndAuditSectionProps {
  ledgerLines: LedgerLine[];
  totalPrice: number;
  monthlyPayment: number;
  styleName: string;
  area: SizeArea;
  tierLabel: string;
  capsuleName: string | null;
  checklistDone: number;
  submittedRequests: AuditRequestRecord[];
  onSubmitAudit: (cadastralOrDistrict: string, phone: string) => void;
  onOpenChecklist: () => void;
}

export function VetoAndAuditSection({
  ledgerLines,
  totalPrice,
  styleName,
  area,
  tierLabel,
  capsuleName,
  checklistDone,
  submittedRequests,
  onSubmitAudit,
  onOpenChecklist,
}: VetoAndAuditSectionProps) {
  const [selectedInstrumentId, setSelectedInstrumentId] = useState<string>('moisture');
  const [cadastralInput, setCadastralInput] = useState('');
  const [phoneInput, setPhoneInput] = useState('');
  const [errorText, setErrorText] = useState('');
  const [justSubmitted, setJustSubmitted] = useState<AuditRequestRecord | null>(null);

  const activeInstrument =
    INSPECTION_INSTRUMENTS.find((item) => item.id === selectedInstrumentId) ||
    INSPECTION_INSTRUMENTS[0];

  // Arrange 10 lines into exact Stitch 2-column order: (01, 06), (02, 07), (03, 08), (04, 09), (05, 10)
  const orderedLines: LedgerLine[] = [];
  for (let i = 0; i < 5; i += 1) {
    if (ledgerLines[i]) orderedLines.push(ledgerLines[i]);
    if (ledgerLines[i + 5]) orderedLines.push(ledgerLines[i + 5]);
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const cleaned = cadastralInput.trim();
    if (cleaned.length < 3) {
      setErrorText('Укажите кадастровый номер или район (минимум 3 символа).');
      return;
    }
    const cleanedPhone = phoneInput.trim();
    if (cleanedPhone && cleanedPhone.replace(/\D/g, '').length < 10) {
      setErrorText('Проверьте формат телефона или оставьте поле пустым.');
      return;
    }

    setErrorText('');
    onSubmitAudit(cleaned, cleanedPhone);
    setJustSubmitted({
      id: `АУ-${String(1040 + submittedRequests.length + 1)}`,
      createdAt: new Date().toLocaleDateString('ru-RU'),
      cadastralOrDistrict: cleaned,
      phone: cleanedPhone,
      styleName,
      area,
      tierLabel,
      capsuleName,
      totalPrice,
      monthlyPayment: 0,
      checklistDone,
    });
    setCadastralInput('');
    setPhoneInput('');
  }

  return (
    <section
      id="veto"
      className="grid grid-cols-1 lg:grid-cols-12 border-b border-light-outline-variant"
    >
      {/* Crimson OKK Veto Stamp */}
      <div className="lg:col-span-5 bg-veto text-on-veto p-6 sm:p-8 flex flex-col justify-between gap-8">
        <div className="flex flex-col gap-5">
          <span className="font-mono-sm border border-on-veto px-2.5 py-1 w-fit">
            ПРАВО ВЕТО ОКК
          </span>
          <h2 className="font-display-md text-on-veto">
            ЗАМОРОЗКА ВЫПЛАТ ПРИ ЛЮБОМ ОТКЛОНЕНИИ
          </h2>

          {/* Interactive Inspection Instrument Switcher */}
          <div className="border-t border-white/30 pt-4 flex flex-col gap-3">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-1">
              {INSPECTION_INSTRUMENTS.map((instrument) => {
                const isActive = instrument.id === selectedInstrumentId;
                return (
                  <button
                    key={instrument.id}
                    type="button"
                    onClick={() => setSelectedInstrumentId(instrument.id)}
                    className={`px-2 py-2 border font-mono-sm text-left transition-colors duration-150 cursor-pointer whitespace-nowrap truncate ${
                      isActive
                        ? 'bg-white text-veto border-white'
                        : 'bg-transparent text-white border-white/40 hover:border-white'
                    }`}
                  >
                    {instrument.name}
                  </button>
                );
              })}
            </div>
            <div className="border border-white/35 bg-black/10 p-3.5 flex flex-col gap-1">
              <div className="flex items-center justify-between gap-2 font-mono-sm">
                <span className="text-white/85">{activeInstrument.stage}</span>
                <span className="text-white tabular-nums">{activeInstrument.target}</span>
              </div>
              <p className="font-body-sm text-white/95">{activeInstrument.vetoRule}</p>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-3">
          <p className="font-body-md text-on-veto/95">
            Независимый контроль приборами: влагомер 10–12%, опрессовка 6 бар, тепловизор и
            аэродверь. Строительство застраховано на весь срок работ до передачи ключей.
          </p>
          <p className="font-mono-sm text-on-veto/90">
            Передача: Бокс с ключами · Цифровой паспорт · Кадастр · Гарантия 5 лет
          </p>
        </div>
      </div>

      {/* 10-Line Escrow Ledger & Audit Form */}
      <div
        id="audit"
        className="lg:col-span-7 p-6 sm:p-8 bg-light-surface flex flex-col justify-between gap-6"
      >
        <div className="flex flex-col gap-5">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-light-outline-variant pb-3">
            <div>
              <h3 className="font-headline-md text-light-on-surface">
                Прозрачная смета из 10 строк
              </h3>
              <p className="font-mono-sm text-light-on-surface-variant mt-0.5 tabular-nums">
                {styleName} · {area} м² · {tierLabel}
                {capsuleName ? ` (${capsuleName})` : ''}
              </p>
            </div>
            <span className="font-mono-sm text-success tabular-nums whitespace-nowrap">
              0 ₽ ДОПЛАТ
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-0.5 font-mono-sm">
            {orderedLines.map((line) => (
              <div
                key={line.index}
                className="flex items-baseline justify-between gap-3 border-b border-light-surface-container-high py-2"
              >
                <span className="text-light-on-surface truncate">
                  {line.index}. {line.label}
                </span>
                <span className="tabular-nums text-light-on-surface shrink-0 whitespace-nowrap">
                  {formatRubles(line.amount)}
                </span>
              </div>
            ))}
          </div>

          <div className="flex items-center justify-between border-t border-light-outline-variant pt-3">
            <button
              type="button"
              onClick={onOpenChecklist}
              className="inline-flex items-center gap-2 font-mono-sm text-light-primary hover:underline cursor-pointer"
            >
              <ClipboardList className="w-4 h-4" aria-hidden="true" />
              <span className="tabular-nums">
                Чек-лист участка: {checklistDone}/40 пройдено
              </span>
            </button>
            <div className="text-right">
              <span className="font-mono-sm text-light-on-surface-variant block">
                Итого по эскроу
              </span>
              <span className="font-title-lg font-mono text-light-on-surface tabular-nums">
                {formatRubles(totalPrice)}
              </span>
            </div>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="grid grid-cols-1 sm:grid-cols-12 gap-2.5 pt-2">
          <input
            type="text"
            value={cadastralInput}
            onChange={(e) => {
              setCadastralInput(e.target.value);
              if (errorText) setErrorText('');
            }}
            placeholder="Кадастровый номер или район (МО / Тверь)"
            aria-label="Кадастровый номер или район"
            className="sm:col-span-5 border border-light-outline-variant bg-light-surface-container-lowest px-3.5 py-3 font-body-sm text-light-on-surface placeholder:text-light-on-surface-variant"
          />
          <input
            type="tel"
            value={phoneInput}
            onChange={(e) => {
              setPhoneInput(e.target.value);
              if (errorText) setErrorText('');
            }}
            placeholder="Телефон (необязательно)"
            aria-label="Телефон для связи"
            className="sm:col-span-3 border border-light-outline-variant bg-light-surface-container-lowest px-3.5 py-3 font-body-sm text-light-on-surface placeholder:text-light-on-surface-variant tabular-nums"
          />
          <button
            type="submit"
            className="sm:col-span-4 bg-light-on-surface hover:bg-light-primary text-light-surface-container-lowest py-3 px-4 font-mono-sm transition-colors duration-150 cursor-pointer whitespace-nowrap"
          >
            Заказать аудит 40 п.
          </button>

          {errorText && (
            <p className="sm:col-span-12 font-mono-sm text-veto" role="alert">
              {errorText}
            </p>
          )}

          {justSubmitted && !errorText && (
            <div
              className="sm:col-span-12 border border-success bg-light-surface-container-lowest p-3 flex items-start gap-2.5"
              role="status"
            >
              <Check className="w-4 h-4 text-success shrink-0 mt-0.5" aria-hidden="true" />
              <div className="font-mono-sm text-success">
                Заявка принята ({justSubmitted.id}). Инженер ОКК свяжется с вами сегодня.
                <span className="block text-light-on-surface-variant mt-0.5">
                  Участок: {justSubmitted.cadastralOrDistrict} · {justSubmitted.styleName}{' '}
                  {justSubmitted.area} м² · {formatRubles(justSubmitted.totalPrice)}
                </span>
              </div>
            </div>
          )}

          {!justSubmitted && submittedRequests.length > 0 && (
            <div className="sm:col-span-12 border-t border-light-surface-container-high pt-2.5 flex flex-wrap items-center justify-between gap-2 font-mono-sm text-light-on-surface-variant">
              <span className="tabular-nums">
                Последняя заявка: {submittedRequests[0].cadastralOrDistrict} (
                {submittedRequests[0].styleName} {submittedRequests[0].area} м²)
              </span>
              <span className="text-success tabular-nums">
                Отправлено: {submittedRequests.length}
              </span>
            </div>
          )}
        </form>
      </div>
    </section>
  );
}
