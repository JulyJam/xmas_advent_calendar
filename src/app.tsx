import { useEffect, useMemo, useState } from 'preact/hooks';
import { Calendar } from './components/Calendar';
import { DoorModal } from './components/DoorModal';
import { Modal } from './components/Modal';
import { StartScreen } from './components/StartScreen';
import { ThemeCards } from './components/ThemeCards';
import { TopBar } from './components/TopBar';
import { Snow } from './components/Snow';
import { DOORS } from './doors';
import { type Lang, type Version, translator } from './i18n';
import { newSeed } from './lib/rng';
import { type Settings, loadProgress, loadSettings, recordResult, saveProgress, saveSettings } from './lib/storage';
import { CALENDAR_YEAR, previewFromUrl } from './lib/unlock';
import { themeById } from './themes';

function browserLang(): Lang {
  return typeof navigator !== 'undefined' && navigator.language?.toLowerCase().startsWith('pt') ? 'pt' : 'en';
}

export function App() {
  const [settings, setSettings] = useState<Settings | null>(() => loadSettings());
  const [progress, setProgress] = useState(() => (settings ? loadProgress(settings.version) : {}));
  const [openDoor, setOpenDoor] = useState<number | null>(null);
  const [themeOpen, setThemeOpen] = useState(false);
  const [now, setNow] = useState(() => new Date());
  const previewAll = useMemo(() => import.meta.env.VITE_PREVIEW_ALL === '1' || previewFromUrl(location.search), []);

  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 60_000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    document.documentElement.lang = settings?.lang === 'pt' ? 'pt-BR' : 'en';
  }, [settings?.lang]);

  const update = (next: Settings) => {
    setSettings(next);
    saveSettings(next);
  };

  if (!settings) {
    return (
      <StartScreen
        initialLang={browserLang()}
        onDone={(lang, version, theme) => {
          update({ lang, version, theme, seed: newSeed(), sound: true });
          setProgress(loadProgress(version));
        }}
      />
    );
  }

  const t = translator(settings.lang);
  const pack = themeById(settings.theme);
  const totalStars = Object.values(progress).reduce((sum, r) => sum + r.stars, 0);
  const beforeDecember = !previewAll && now < new Date(CALENDAR_YEAR, 11, 1);
  const palette = pack.palette;

  const setVersion = (version: Version) => {
    update({ ...settings, version });
    setProgress(loadProgress(version));
  };

  const setTheme = (theme: string) => {
    if (theme !== settings.theme) update({ ...settings, theme, seed: newSeed() });
    setThemeOpen(false);
  };

  const finishDoor = (door: number, stars: number) => {
    const next = recordResult(progress, door, stars);
    setProgress(next);
    saveProgress(settings.version, next);
  };

  return (
    <div
      class="app"
      style={{
        '--accent': palette[0],
        '--accent-2': palette[1],
        '--accent-3': palette[2],
        '--accent-4': palette[3],
        '--accent-5': palette[4],
      }}
    >
      <Snow />
      <TopBar
        lang={settings.lang}
        version={settings.version}
        themeName={pack.name[settings.lang]}
        stars={totalStars}
        t={t}
        onLang={(lang) => update({ ...settings, lang })}
        onVersion={setVersion}
        onTheme={() => setThemeOpen(true)}
      />
      <main class="page">
        <header class="page-header">
          <p class="eyebrow">{pack.name[settings.lang]}</p>
          <h1>{t('appTitle')}</h1>
          <p class="tagline">{pack.tagline[settings.lang]}</p>
        </header>
        {beforeDecember && <p class="notice">{t('beforeDecember')}</p>}
        <Calendar
          pack={pack}
          progress={progress}
          now={now}
          previewAll={previewAll}
          lang={settings.lang}
          t={t}
          onOpen={setOpenDoor}
        />
        <footer class="page-footer">{settings.lang === 'pt' ? 'Feliz Natal!' : 'Merry Christmas!'} · {CALENDAR_YEAR}</footer>
      </main>

      {openDoor !== null && (
        <DoorModal
          plan={DOORS[openDoor - 1]}
          pack={pack}
          themeSeed={settings.seed}
          lang={settings.lang}
          version={settings.version}
          now={now}
          previewAll={previewAll}
          t={t}
          onClose={() => setOpenDoor(null)}
          onFinish={finishDoor}
        />
      )}

      {themeOpen && (
        <Modal label={t('changeTheme')} onClose={() => setThemeOpen(false)} closeLabel={t('close')} wide>
          <div class="theme-modal">
            <h2>{t('changeTheme')}</h2>
            <p class="soft">{t('changeThemeNote')}</p>
            <ThemeCards lang={settings.lang} t={t} selected={settings.theme} onSelect={setTheme} />
          </div>
        </Modal>
      )}
    </div>
  );
}
