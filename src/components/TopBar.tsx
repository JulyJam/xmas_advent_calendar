import type { Lang, T, Version } from '../i18n';

interface Props {
  lang: Lang;
  version: Version;
  themeName: string;
  stars: number;
  t: T;
  onLang: (lang: Lang) => void;
  onVersion: (version: Version) => void;
  onTheme: () => void;
}

export function TopBar({ lang, version, themeName, stars, t, onLang, onVersion, onTheme }: Props) {
  return (
    <nav class="topbar">
      <div class="segmented" role="group" aria-label={t('language')}>
        {(['en', 'pt'] as Lang[]).map((l) => (
          <button key={l} class={lang === l ? 'on' : ''} aria-pressed={lang === l} onClick={() => onLang(l)}>
            {l.toUpperCase()}
          </button>
        ))}
      </div>
      <div class="segmented" role="group" aria-label={t('version')}>
        {(['kids', 'adults'] as Version[]).map((v) => (
          <button key={v} class={version === v ? 'on' : ''} aria-pressed={version === v} onClick={() => onVersion(v)}>
            {t(v)}
          </button>
        ))}
      </div>
      <button class="theme-button" onClick={onTheme} title={t('changeTheme')}>
        {t('theme')}: <strong>{themeName}</strong>
      </button>
      <span class="star-total" aria-label={`${stars} ${t('stars')}`}>
        <span aria-hidden="true">★</span> {stars}
      </span>
    </nav>
  );
}
