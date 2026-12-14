import { useMemo, useState } from 'react';
import { motion } from 'motion/react';
import {
  Check,
  Copy,
  ExternalLink,
  Github,
  Mail,
  MessageCircle,
  Phone,
  Send,
  Share2,
} from 'lucide-react';
import type {
  ContactChannelId,
  MascotMood,
  ServiceIntentId,
} from '../../types/portfolio';
import { CONTACT_CHANNELS, PROFILE } from '../../data/profile';
import {
  buildFormattedInquiry,
  buildGmailComposeUrl,
  copyTextSafely,
} from '../../lib/contact';
import { useLanguage } from '../../context/LanguageContext';
import { useReducedMotionPref } from '../../hooks/useReducedMotionPref';
import { RaccoonMascot } from '../mascot/RaccoonMascot';
import { SpotlightCard } from '../ui/SpotlightCard';
import { MagneticButton } from '../ui/MagneticButton';

const CHANNEL_ICONS: Record<ContactChannelId, typeof Mail> = {
  email: Mail,
  zalo: MessageCircle,
  telegram: Send,
  facebook: Share2,
  phone1: Phone,
  phone2: Phone,
  github: Github,
};

const INTENT_IDS: ServiceIntentId[] = ['hiring', 'landing', 'fullstack', 'other'];

export interface ContactLaunchpadProps {
  selectedIntent: ServiceIntentId;
  onIntentChange: (intent: ServiceIntentId) => void;
  onNotify: (message: string) => void;
}

export function ContactLaunchpad({
  selectedIntent,
  onIntentChange,
  onNotify,
}: ContactLaunchpadProps) {
  const { locale, t } = useLanguage();
  const reducedMotion = useReducedMotionPref();
  const [mood, setMood] = useState<MascotMood>('idle');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [senderName, setSenderName] = useState('');
  const [message, setMessage] = useState('');

  const gmailUrl = useMemo(
    () =>
      buildGmailComposeUrl({
        to: PROFILE.email,
        locale,
        intent: selectedIntent,
        senderName,
        message,
      }),
    [locale, selectedIntent, senderName, message]
  );

  const handleCopy = async (id: string, value: string, label: string) => {
    const ok = await copyTextSafely(value);
    if (ok) {
      setCopiedId(id);
      setMood('copied');
      onNotify(`${t.contact.toastCopied}: ${label}`);
      window.setTimeout(() => {
        setCopiedId((prev) => (prev === id ? null : prev));
      }, 1800);
    } else {
      onNotify(t.contact.toastCopyFailed);
    }
  };

  const handleCopyComposer = async () => {
    const text = buildFormattedInquiry({
      locale,
      intent: selectedIntent,
      senderName,
      message,
    });
    const ok = await copyTextSafely(text);
    if (ok) {
      setMood('copied');
      onNotify(t.contact.toastComposerCopied);
    } else {
      onNotify(t.contact.toastCopyFailed);
    }
  };

  return (
    <section
      id="contact"
      className="relative border-t border-[var(--border-subtle)] pb-24 pt-24 sm:pb-32 sm:pt-32"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <h2
            className="hero-heading font-display font-black uppercase leading-none tracking-tight"
            style={{ fontSize: 'clamp(2.8rem, 9vw, 120px)' }}
          >
            {locale === 'vi' ? 'Contact' : 'Contact'}
          </h2>
          <p className="mt-3 text-base font-light leading-relaxed text-[var(--text-secondary)]">
            {t.contact.sectionSubtitle}
          </p>
        </div>

        {/* Contact Card with Layer 2 Anchor #3: Peeking Raccoon Companion */}
        <div className="relative mt-28 rounded-[2rem] border border-[var(--border-strong)] bg-[var(--bg-surface)] p-6 shadow-[var(--shadow-card)] sm:mt-24 sm:p-8 lg:p-10">
          {/* Peeking 148x96 Raccoon perched over top border */}
          <div className="absolute -top-[74px] left-6 z-20 sm:left-10">
            <RaccoonMascot
              variant="peeking"
              mood={mood}
              speechText={t.contact.mascotSpeech[mood]}
            />
          </div>

          <div className="grid gap-10 pt-4 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12">
            {/* Left: All 7 Direct Channels */}
            <div>
              <h3 className="font-display text-xl font-bold text-[var(--text-primary)]">
                {t.contact.channelsHeading}
              </h3>

              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                {CONTACT_CHANNELS.map((channel) => {
                  const Icon = CHANNEL_ICONS[channel.id];
                  const isCopied = copiedId === channel.id;
                  const isWide = channel.id === 'email';

                  return (
                    <SpotlightCard
                      key={channel.id}
                      data-testid={`contact-channel-${channel.id}`}
                      onMouseEnter={() => setMood(channel.mood)}
                      onMouseLeave={() => setMood('idle')}
                      className={`group flex flex-col justify-between rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/65 p-4 transition-colors duration-200 hover:border-[var(--accent-primary)] ${
                        isWide ? 'sm:col-span-2' : ''
                      }`}
                    >
                      <div className="relative z-10 flex items-start justify-between gap-2">
                        <div className="flex items-center gap-2.5">
                          <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[var(--accent-primary-soft)] text-[var(--accent-primary)]">
                            <Icon className="h-4 w-4" />
                          </span>
                          <div className="min-w-0">
                            <span className="block text-xs font-medium text-[var(--text-secondary)]">
                              {channel.label[locale]}
                            </span>
                            <span className="block truncate font-mono text-sm font-semibold text-[var(--text-primary)]">
                              {channel.displayValue}
                            </span>
                          </div>
                        </div>
                      </div>

                      <p className="relative z-10 mt-2.5 text-xs text-[var(--text-secondary)]">
                        {channel.hint[locale]}
                      </p>

                      <div className="relative z-10 mt-3.5 flex items-center gap-2">
                        <a
                          href={channel.href}
                          target={channel.external ? '_blank' : undefined}
                          rel={channel.external ? 'noopener noreferrer' : undefined}
                          className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-[var(--bg-surface)] px-3 py-2 text-xs font-semibold text-[var(--text-primary)] transition-colors hover:bg-[var(--accent-primary)] hover:text-[var(--accent-primary-ink)]"
                        >
                          <span>{t.contact.openBtn}</span>
                          <ExternalLink className="h-3.5 w-3.5" />
                        </a>

                        <button
                          type="button"
                          onClick={() =>
                            handleCopy(
                              channel.id,
                              channel.copyValue,
                              channel.displayValue
                            )
                          }
                          aria-label={`${t.contact.copyBtn} ${channel.displayValue}`}
                          className="inline-flex items-center gap-1 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-base)]/60 px-3 py-2 text-xs font-semibold text-[var(--text-secondary)] transition-colors hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)]"
                        >
                          {isCopied ? (
                            <>
                              <Check className="h-3.5 w-3.5 text-[var(--accent-live)]" />
                              <span>{t.contact.copiedLabel}</span>
                            </>
                          ) : (
                            <>
                              <Copy className="h-3.5 w-3.5" />
                              <span>{t.contact.copyBtn}</span>
                            </>
                          )}
                        </button>
                      </div>
                    </SpotlightCard>
                  );
                })}
              </div>
            </div>

            {/* Right: Zero-Backend Quick Message Composer */}
            <div
              onMouseEnter={() => setMood('curious')}
              onMouseLeave={() => setMood('idle')}
              className="flex flex-col justify-between rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-base)]/65 p-5 sm:p-6"
            >
              <div>
                <h3 className="font-display text-xl font-bold text-[var(--text-primary)]">
                  {t.contact.composerHeading}
                </h3>
                <p className="mt-1 text-sm text-[var(--text-secondary)]">
                  {t.contact.composerSubtitle}
                </p>

                <div className="mt-5">
                  <span className="block text-xs font-semibold text-[var(--text-secondary)]">
                    {t.contact.intentLabel}
                  </span>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {INTENT_IDS.map((intentId) => {
                      const active = selectedIntent === intentId;
                      return (
                        <button
                          key={intentId}
                          type="button"
                          onClick={() => onIntentChange(intentId)}
                          className={`relative rounded-full border px-3 py-1.5 text-xs font-semibold transition-colors ${
                            active
                              ? 'border-[var(--accent-primary)] text-[var(--accent-primary-ink)]'
                              : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                          }`}
                        >
                          {active && (
                            <motion.span
                              layoutId="contact-intent-pill"
                              transition={
                                reducedMotion
                                  ? { duration: 0.01 }
                                  : { type: 'spring', stiffness: 380, damping: 28 }
                              }
                              className="absolute inset-0 z-0 rounded-full bg-[var(--accent-primary)]"
                            />
                          )}
                          <span className="relative z-10">{t.contact.intents[intentId]}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="mt-5 space-y-4">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-semibold text-[var(--text-secondary)]"
                    >
                      {t.contact.nameLabel}
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={senderName}
                      onChange={(e) => setSenderName(e.target.value)}
                      placeholder={t.contact.namePlaceholder}
                      className="mt-1.5 w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-primary)] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-semibold text-[var(--text-secondary)]"
                    >
                      {t.contact.messageLabel}
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder={t.contact.messagePlaceholder}
                      className="mt-1.5 w-full resize-none rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-primary)] focus:outline-none"
                    />
                  </div>
                </div>
              </div>

              <div className="mt-6 space-y-2.5">
                <MagneticButton className="w-full" strength={0.75}>
                  <a
                    href={gmailUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="ms-contact-pill inline-flex w-full items-center justify-center gap-2 rounded-full px-6 py-4 text-sm font-medium uppercase tracking-widest text-white transition-transform hover:-translate-y-0.5"
                  >
                    <Mail className="h-4 w-4" />
                    <span>{t.contact.sendGmail}</span>
                  </a>
                </MagneticButton>

                <button
                  type="button"
                  onClick={handleCopyComposer}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-surface)] px-5 py-3 text-sm font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)]"
                >
                  <Copy className="h-4 w-4" />
                  <span>{t.contact.copyForChat}</span>
                </button>

                <div className="grid grid-cols-2 gap-2.5 pt-1">
                  <a
                    href={`https://zalo.me/${PROFILE.zalo}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/70 py-2 text-xs font-semibold text-[var(--text-primary)] hover:border-[var(--accent-primary)]"
                  >
                    <MessageCircle className="h-3.5 w-3.5 text-[var(--accent-primary)]" />
                    {t.contact.openZalo}
                  </a>
                  <a
                    href={PROFILE.telegramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/70 py-2 text-xs font-semibold text-[var(--text-primary)] hover:border-[var(--accent-primary)]"
                  >
                    <Send className="h-3.5 w-3.5 text-[var(--accent-primary)]" />
                    {t.contact.openTelegram}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
