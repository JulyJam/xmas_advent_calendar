import { useState } from 'preact/hooks';
import { type Lang, type Version, translator } from '../i18n';
import { ThemeCards } from './ThemeCards';

export function StartScreen({ initialLang, onDone }: { initialLang: Lang; onDone: (lang: Lang, version: Version, theme: string) => void }) {
  const [step, setStep] = useState(0);
  const [lang, setLang] = useState<Lang>(initialLang);
  const [version, setVersion] = useState<Version>('kids');
  const [theme, setTheme] = useState('cozy-cats');
  const t = translator(lang);

  return (
    <main class="start">
      <header class="start-header">
        <p class="eyebrow">{lang === 'pt' ? 'Natal 2026' : 'Christmas 2026'}</p>
        <h1>{t('appTitle')}</h1>
        <p class="tagline">{t('appTagline')}</p>
      </header>

      <section class="start-card">
        <ol class="steps" aria-hidden="true">
          {[0, 1, 2].map((i) => (
            <li key={i} class={i === step ? 'on' : i < step ? 'done' : ''} />
          ))}
        </ol>

        {step === 0 && (
          <>
            <h2>{t('chooseLanguage')}</h2>
            <div class="choice-row">
              {(['en', 'pt'] as Lang[]).map((l) => (
                <button key={l} class={`choice ${lang === l ? 'selected' : ''}`} aria-pressed={lang === l} onClick={() => setLang(l)}>
                  <span class="choice-title">{l === 'en' ? 'English' : 'Português'}</span>
                </button>
              ))}
            </div>
          </>
        )}

        {step === 1 && (
          <>
            <h2>{t('chooseVersion')}</h2>
            <div class="choice-row">
              {(['kids', 'adults'] as Version[]).map((v) => (
                <button key={v} class={`choice ${version === v ? 'selected' : ''}`} aria-pressed={version === v} onClick={() => setVersion(v)}>
                  <span class="choice-title">{t(v)}</span>
                  <span class="choice-blurb">{t(v === 'kids' ? 'kidsBlurb' : 'adultsBlurb')}</span>
                </button>
              ))}
            </div>
          </>
        )}

        {step === 2 && (
          <>
            <h2>{t('chooseTheme')}</h2>
            <ThemeCards lang={lang} t={t} selected={theme} onSelect={setTheme} />
          </>
        )}

        <div class="start-actions">
          {step > 0 ? (
            <button class="btn quiet" onClick={() => setStep(step - 1)}>
              {t('back')}
            </button>
          ) : (
            <span />
          )}
          {step < 2 ? (
            <button class="btn" onClick={() => setStep(step + 1)}>
              {t('next')}
            </button>
          ) : (
            <button class="btn" onClick={() => onDone(lang, version, theme)}>
              {t('start')}
            </button>
          )}
        </div>
      </section>
    </main>
  );
}
