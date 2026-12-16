import { useState } from 'preact/hooks';
import type { DoorPlan } from '../doors';
import type { Lang, T, Version } from '../i18n';
import { mixSeed } from '../lib/rng';
import { daysUntil, isUnlocked } from '../lib/unlock';
import type { ThemePack } from '../themes/types';
import { StarRow } from '../games/shared';
import { Modal } from './Modal';

interface Props {
  plan: DoorPlan;
  pack: ThemePack;
  themeSeed: number;
  lang: Lang;
  version: Version;
  now: Date;
  previewAll: boolean;
  t: T;
  onClose: () => void;
  onFinish: (door: number, stars: number) => void;
}

export function DoorModal({ plan, pack, themeSeed, lang, version, now, previewAll, t, onClose, onFinish }: Props) {
  const [result, setResult] = useState<number | null>(null);
  const [round, setRound] = useState(0);
  const scene = pack.scenes[plan.door % pack.scenes.length];
  const unlocked = isUnlocked(plan.door, now, previewAll);
  const game = plan.game;
  const title = `${t('door')} ${plan.door}`;

  const finish = (stars: number) => {
    setResult(stars);
    onFinish(plan.door, stars);
  };

  let body;
  if (!unlocked) {
    const days = daysUntil(plan.door, now);
    body = (
      <div class="door-message">
        <p>{t('locked', { day: plan.door })}</p>
        <p class="soft">{days === 1 ? t('lockedOneDay') : t('lockedDays', { n: days })}</p>
      </div>
    );
  } else if (!game) {
    body = (
      <div class="door-message">
        <p>{t('gameComingSoon')}</p>
      </div>
    );
  } else if (result !== null) {
    body = (
      <div class="door-message celebrate">
        <h3>{t('wellDone')}</h3>
        <StarRow count={result} />
        <p>{t('youEarned', { n: result })}</p>
        <div class="game-actions">
          <button
            class="btn quiet"
            onClick={() => {
              setResult(null);
              setRound(round + 1);
            }}
          >
            {t('playAgain')}
          </button>
          <button class="btn" onClick={onClose}>
            {t('backToCalendar')}
          </button>
        </div>
      </div>
    );
  } else {
    const Game = game.component;
    body = (
      <Game
        key={`${round}-${pack.id}-${lang}-${version}`}
        pack={pack}
        seed={mixSeed(themeSeed, plan.door, lang, version)}
        lang={lang}
        version={version}
        level={plan.level}
        t={t}
        onFinish={finish}
      />
    );
  }

  return (
    <Modal label={title} onClose={onClose} closeLabel={t('close')} wide={!!game && unlocked && result === null}>
      <div class="door-hero" style={{ backgroundImage: `url(${scene.src})` }}>
        <div class="door-hero-text">
          <span class="eyebrow">{title}</span>
          <h2>{game && unlocked ? t(game.title) : scene.label[lang]}</h2>
          {game && unlocked && result === null && <p>{t(game.help)}</p>}
        </div>
      </div>
      <div class="door-body">{body}</div>
    </Modal>
  );
}
