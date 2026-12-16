import type { Lang, T } from '../i18n';
import { THEMES } from '../themes';

export function ThemeCards({ lang, t, selected, onSelect }: { lang: Lang; t: T; selected: string; onSelect: (id: string) => void }) {
  return (
    <div class="theme-cards">
      {THEMES.map((theme) => (
        <button
          key={theme.id}
          class={`theme-card ${selected === theme.id ? 'selected' : ''}`}
          disabled={!theme.ready}
          aria-pressed={selected === theme.id}
          onClick={() => onSelect(theme.id)}
        >
          <img src={theme.cover} alt="" loading="lazy" />
          <span class="theme-name">{theme.name[lang]}</span>
          <span class="theme-tagline">{theme.ready ? theme.tagline[lang] : t('comingSoon')}</span>
          <span class="swatches" aria-hidden="true">
            {theme.palette.map((c) => (
              <i key={c} style={{ background: c }} />
            ))}
          </span>
        </button>
      ))}
    </div>
  );
}
