import { useEffect, useMemo, useState } from 'react';
import {
  ARCHITECTURAL_STYLES,
  HERO_IMAGE,
  HOUSE_SIZES,
  INTERIOR_CAPSULES,
  type AuditRequestRecord,
  type SerialModel,
  type SizeArea,
  type StyleId,
  type TierId,
  calculateMonthlyPayment,
  computeLedgerLines,
} from './data/catalog';
import { Header } from './components/Header';
import { SwissImage } from './components/SwissImage';
import { ConfiguratorSection } from './components/ConfiguratorSection';
import { VetoAndAuditSection } from './components/VetoAndAuditSection';
import { ModelsCatalogModal } from './components/ModelsCatalogModal';
import { AuditChecklistModal } from './components/AuditChecklistModal';

const STORAGE_CHECKLIST_KEY = 'modul15_checklist_v1';
const STORAGE_REQUESTS_KEY = 'modul15_audit_requests_v1';

export default function App() {
  const [selectedStyleId, setSelectedStyleId] = useState<StyleId>('scandinavian');
  const [selectedSizeArea, setSelectedSizeArea] = useState<SizeArea>(84);
  const [selectedTier, setSelectedTier] = useState<TierId>('prefinished');
  const [selectedCapsuleId, setSelectedCapsuleId] = useState<string>(INTERIOR_CAPSULES[0].id);

  const [downPaymentPct, setDownPaymentPct] = useState<number>(20);
  const [annualRatePct, setAnnualRatePct] = useState<number>(6);
  const [termYears, setTermYears] = useState<number>(20);

  const [catalogOpen, setCatalogOpen] = useState(false);
  const [checklistOpen, setChecklistOpen] = useState(false);

  const [checkedKeys, setCheckedKeys] = useState<Record<string, boolean>>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_CHECKLIST_KEY);
      return saved ? (JSON.parse(saved) as Record<string, boolean>) : {};
    } catch {
      return {};
    }
  });

  const [submittedRequests, setSubmittedRequests] = useState<AuditRequestRecord[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_REQUESTS_KEY);
      return saved ? (JSON.parse(saved) as AuditRequestRecord[]) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_CHECKLIST_KEY, JSON.stringify(checkedKeys));
    } catch {
      // Ignore storage quota errors
    }
  }, [checkedKeys]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_REQUESTS_KEY, JSON.stringify(submittedRequests));
    } catch {
      // Ignore storage quota errors
    }
  }, [submittedRequests]);

  const activeStyle = useMemo(
    () => ARCHITECTURAL_STYLES.find((s) => s.id === selectedStyleId) || ARCHITECTURAL_STYLES[1],
    [selectedStyleId]
  );

  const activeSize = useMemo(
    () => HOUSE_SIZES.find((s) => s.area === selectedSizeArea) || HOUSE_SIZES[1],
    [selectedSizeArea]
  );

  const activeCapsule = useMemo(
    () => INTERIOR_CAPSULES.find((c) => c.id === selectedCapsuleId) || INTERIOR_CAPSULES[0],
    [selectedCapsuleId]
  );

  const totalPrice = useMemo(
    () => activeSize.basePrice + (selectedTier === 'turnkey' ? activeSize.turnkeyAdd : 0),
    [activeSize, selectedTier]
  );

  const monthlyPayment = useMemo(
    () => calculateMonthlyPayment(totalPrice, downPaymentPct, annualRatePct, termYears),
    [totalPrice, downPaymentPct, annualRatePct, termYears]
  );

  const ledgerLines = useMemo(
    () => computeLedgerLines(activeSize.basePrice, activeSize.turnkeyAdd, selectedTier),
    [activeSize, selectedTier]
  );

  const checklistDone = useMemo(
    () => Object.values(checkedKeys).filter(Boolean).length,
    [checkedKeys]
  );

  const tierLabel = selectedTier === 'prefinished' ? 'Предчистовая' : 'Под ключ';

  function handlePickModel(model: SerialModel) {
    setSelectedStyleId(model.styleId);
    setSelectedSizeArea(model.sizePreset);
    const el = document.getElementById('configurator');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  }

  function handleToggleChecklistKey(key: string) {
    setCheckedKeys((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  }

  function handleSubmitAudit(cadastralOrDistrict: string, phone: string) {
    const newRecord: AuditRequestRecord = {
      id: `АУ-${String(1040 + submittedRequests.length + 1)}`,
      createdAt: new Date().toLocaleDateString('ru-RU'),
      cadastralOrDistrict,
      phone,
      styleName: activeStyle.name,
      area: activeSize.area,
      tierLabel,
      capsuleName: selectedTier === 'turnkey' ? activeCapsule.name : null,
      totalPrice,
      monthlyPayment,
      checklistDone,
    };
    setSubmittedRequests((prev) => [newRecord, ...prev]);
  }

  return (
    <div className="min-h-screen flex flex-col bg-light-surface text-light-on-surface">
      <Header
        onOpenCatalog={() => setCatalogOpen(true)}
        onOpenChecklist={() => setChecklistOpen(true)}
      />

      <main
        id="top"
        className="flex-1 max-w-7xl w-full mx-auto border-x border-light-outline-variant bg-light-surface-container-lowest"
      >
        {/* Swiss Poster Hero */}
        <section className="grid grid-cols-1 lg:grid-cols-12 border-b border-light-outline-variant items-stretch">
          <div className="lg:col-span-7 p-6 sm:p-8 lg:p-10 border-b lg:border-b-0 lg:border-r border-light-outline-variant flex flex-col justify-between gap-10">
            <div className="flex flex-col gap-4">
              <span className="inline-block bg-light-on-surface text-light-surface-container-lowest font-mono-sm px-2.5 py-1 w-fit">
                ЭСКРОУ 186-ФЗ · ИПОТЕКА 6% · МСК / МО / ТВЕРЬ
              </span>
              <h1 className="font-display-hero text-light-on-surface">
                ЧАСТНЫЙ ДОМ КАК СЕРИЙНЫЙ ПРОДУКТ
              </h1>
            </div>
            <p className="font-body-lg text-light-on-surface-variant max-w-[60ch]">
              Мы не продаём участки и не строим по случайным эскизам. 15 одноэтажных моделей
              (58–148 м², 0 лестниц), аудит вашей земли по 40 пунктам и эскроу 186-ФЗ.
            </p>
          </div>

          <div className="lg:col-span-5 flex flex-col">
            <SwissImage
              src={HERO_IMAGE}
              alt="Одноэтажный дом заводской точности"
              fallbackTitle="МОДУЛЬ 15 · Одноэтажный дом"
              className="w-full h-64 sm:h-72 lg:h-[296px] object-cover border-b border-light-outline-variant"
            />
            <div className="grid grid-cols-3 divide-x divide-light-outline-variant flex-1 bg-light-surface">
              <div className="p-4 flex flex-col justify-between gap-2">
                <span className="font-mono-sm text-light-on-surface-variant">СУШКА БРУСА</span>
                <span className="font-headline-md font-mono text-light-on-surface tabular-nums whitespace-nowrap">
                  10–12%
                </span>
              </div>
              <div className="p-4 flex flex-col justify-between gap-2">
                <span className="font-mono-sm text-light-on-surface-variant">КОНТУР</span>
                <span className="font-headline-md font-mono text-light-on-surface tabular-nums whitespace-nowrap">
                  225 мм
                </span>
              </div>
              <div className="p-4 flex flex-col justify-between gap-2">
                <span className="font-mono-sm text-light-on-surface-variant">ИПОТЕКА</span>
                <span className="font-headline-md font-mono text-light-primary tabular-nums whitespace-nowrap">
                  6.0%
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* Live Split-Screen Configurator */}
        <ConfiguratorSection
          selectedStyleId={selectedStyleId}
          selectedSizeArea={selectedSizeArea}
          selectedTier={selectedTier}
          selectedCapsuleId={selectedCapsuleId}
          downPaymentPct={downPaymentPct}
          annualRatePct={annualRatePct}
          termYears={termYears}
          totalPrice={totalPrice}
          monthlyPayment={monthlyPayment}
          onSelectStyle={setSelectedStyleId}
          onSelectSize={setSelectedSizeArea}
          onSelectTier={setSelectedTier}
          onSelectCapsule={setSelectedCapsuleId}
          onChangeDownPayment={setDownPaymentPct}
          onChangeRate={setAnnualRatePct}
          onChangeTerm={setTermYears}
          onOpenCatalog={() => setCatalogOpen(true)}
        />

        {/* Crimson OKK Veto + 10-Line Escrow Ledger */}
        <VetoAndAuditSection
          ledgerLines={ledgerLines}
          totalPrice={totalPrice}
          monthlyPayment={monthlyPayment}
          styleName={activeStyle.name}
          area={activeSize.area}
          tierLabel={tierLabel}
          capsuleName={selectedTier === 'turnkey' ? activeCapsule.name : null}
          checklistDone={checklistDone}
          submittedRequests={submittedRequests}
          onSubmitAudit={handleSubmitAudit}
          onOpenChecklist={() => setChecklistOpen(true)}
        />
      </main>

      {/* Quiet Swiss Grid Footer */}
      <footer className="border-t border-light-outline-variant bg-light-surface-container-lowest">
        <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-light-outline-variant font-mono-sm text-light-on-surface-variant">
          <div className="p-4 text-light-on-surface">© МОДУЛЬ 15 · 2026</div>
          <div className="p-4">Эскроу 186-ФЗ · МСК / МО / Тверь</div>
          <button
            type="button"
            onClick={() => setCatalogOpen(true)}
            className="p-4 text-left hover:bg-light-surface hover:text-light-on-surface transition-colors cursor-pointer"
          >
            Каталог 15 моделей (58–148 м²)
          </button>
          <button
            type="button"
            onClick={() => setChecklistOpen(true)}
            className="p-4 text-left hover:bg-light-surface hover:text-light-primary transition-colors cursor-pointer tabular-nums"
          >
            Чек-лист участка ({checklistDone}/40) →
          </button>
        </div>
      </footer>

      <ModelsCatalogModal
        open={catalogOpen}
        onClose={() => setCatalogOpen(false)}
        onPickModel={handlePickModel}
      />

      <AuditChecklistModal
        open={checklistOpen}
        checkedKeys={checkedKeys}
        onToggleKey={handleToggleChecklistKey}
        onResetAll={() => setCheckedKeys({})}
        onClose={() => setChecklistOpen(false)}
      />
    </div>
  );
}
