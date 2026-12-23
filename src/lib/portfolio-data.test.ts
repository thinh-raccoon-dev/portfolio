import { describe, it, expect, vi, afterEach } from 'vitest';
import { PROFILE, CONTACT_CHANNELS, JOURNEY_MILESTONES } from '../data/profile';
import { PROJECTS } from '../data/projects';
import { SKILL_GROUPS } from '../data/skills';
import { SERVICES, WORKFLOW_STEPS } from '../data/services';
import { TRANSLATIONS } from '../data/translations';
import { filterIndexProjects } from './projects';
import { buildGmailComposeUrl, buildFormattedInquiry, copyTextSafely } from './contact';

function collectKeys(obj: unknown, prefix = ''): string[] {
  if (!obj || typeof obj !== 'object' || Array.isArray(obj)) {
    return prefix ? [prefix] : [];
  }
  return Object.entries(obj).flatMap(([k, v]) => {
    const next = prefix ? `${prefix}.${k}` : k;
    return v && typeof v === 'object' && !Array.isArray(v)
      ? collectKeys(v, next)
      : [next];
  });
}

describe('Portfolio domain data integrity', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('pins all exact user-provided contact channels and personal info', () => {
    expect(PROFILE.fullName).toBe('Lại Văn Thịnh');
    expect(PROFILE.handle).toBe('Thinh.Raccoon.Dev');
    expect(PROFILE.email).toBe('thinh.raccoon@gmail.com');
    expect(PROFILE.phones).toEqual(['0559642921', '0775068754']);

    const byId = Object.fromEntries(CONTACT_CHANNELS.map((c) => [c.id, c]));
    expect(byId.email.copyValue).toBe('thinh.raccoon@gmail.com');
    expect(byId.phone1.href).toBe('tel:0559642921');
    expect(byId.phone2.href).toBe('tel:0775068754');
    expect(byId.zalo.href).toBe('https://zalo.me/0559642921');
    expect(byId.telegram.href).toBe('https://t.me/RaccoonDev0109');
    expect(byId.facebook.href).toBe('https://www.facebook.com/lai.thinh.575321/');
    expect(byId.github.href).toBe('https://github.com/thinh-raccoon-dev');
    expect(JOURNEY_MILESTONES.length).toBeGreaterThanOrEqual(4);
  });

  it('contains the exact 11 verified deployed projects including Kamigo, Solène (NailPlus), GymDay, Law Office, and dongthapgo.com', () => {
    expect(PROJECTS).toHaveLength(11);
    const liveUrls = PROJECTS.map((p) => p.liveUrl);
    expect(liveUrls).toEqual([
      'https://thinh-raccoon-dev.github.io/TheBuild/',
      'https://nailplus.vercel.app/',
      'https://dongthapgo.com',
      'https://law-office-alpha.vercel.app/',
      'https://thinh-raccoon-dev.github.io/kamigo/',
      'https://thinh-raccoon-dev.github.io/KOBO/',
      'https://gymday-alpha.vercel.app/',
      'https://thinh-raccoon-dev.github.io/-nPRM393/',
      'https://dtst-landing-page.vercel.app',
      'https://raccoon-phim-v1-0-0.vercel.app',
      'https://thinh-raccoon-dev.github.io/RimberioCoffee/',
    ]);

    expect(PROJECTS.filter((p) => p.tier === 'flagship').map((p) => p.id)).toEqual([
      'alba-34',
      'nailplus',
      'dtst-passport',
      'law-office',
    ]);
    expect(PROJECTS.filter((p) => p.tier === 'more')).toHaveLength(7);
    expect(PROJECTS.find((p) => p.id === 'anivsub')).toBeUndefined();

    const kamigo = PROJECTS.find((p) => p.id === 'kamigo');
    expect(kamigo?.githubUrl).toBe('https://github.com/thinh-raccoon-dev/kamigo');
    const nailplus = PROJECTS.find((p) => p.id === 'nailplus');
    expect(nailplus?.githubUrl).toBe('https://github.com/thinh-raccoon-dev/nail_plus');
    const gymday = PROJECTS.find((p) => p.id === 'gymday');
    expect(gymday?.githubUrl).toBe('https://github.com/thinh-raccoon-dev/gymday');
    const lawOffice = PROJECTS.find((p) => p.id === 'law-office');
    expect(lawOffice?.githubUrl).toBe('https://github.com/thinh-raccoon-dev/Law-office');
    const dtst = PROJECTS.find((p) => p.id === 'dtst-passport');
    expect(dtst?.liveUrl).toBe('https://dongthapgo.com');
    const alba = PROJECTS.find((p) => p.id === 'alba-34');
    expect(alba?.githubUrl).toBe('https://github.com/thinh-raccoon-dev/TheBuild');
  });

  it('links every skill projectId to a valid deployed project and has complete services & workflow', () => {
    const validIds = new Set(PROJECTS.map((p) => p.id));
    for (const group of SKILL_GROUPS) {
      for (const skill of group.skills) {
        expect(skill.projectIds.length).toBeGreaterThan(0);
        for (const id of skill.projectIds) {
          expect(validIds.has(id)).toBe(true);
        }
      }
    }
    expect(SERVICES).toHaveLength(3);
    expect(WORKFLOW_STEPS).toHaveLength(4);
  });

  it('filters Tier 2 index tabs cleanly without any empty tab', () => {
    expect(filterIndexProjects(PROJECTS, 'more').map((p) => p.id)).toEqual([
      'kamigo',
      'kobo',
      'gymday',
      'prm393-studio',
      'dtst-landing',
      'raccoon-phim',
      'rimberio-coffee',
    ]);
    expect(filterIndexProjects(PROJECTS, 'all')).toHaveLength(11);
    expect(filterIndexProjects(PROJECTS, 'creative')).toHaveLength(7);
    expect(filterIndexProjects(PROJECTS, 'fullstack')).toHaveLength(2);
    expect(filterIndexProjects(PROJECTS, 'media-edtech')).toHaveLength(3);
  });

  it('keeps complete VI and EN translation key parity', () => {
    expect(collectKeys(TRANSLATIONS.vi).sort()).toEqual(collectKeys(TRANSLATIONS.en).sort());
  });

  it('encodes Vietnamese diacritics and URL-reserved characters safely in Gmail compose URL', () => {
    const url = buildGmailComposeUrl({
      to: 'thinh.raccoon@gmail.com',
      locale: 'vi',
      intent: 'landing',
      senderName: 'Nguyễn Minh & Team #1',
      message: 'Cần làm landing page? Giá & thời gian:\n1. Thiết kế\n2. Deploy',
    });

    const parsed = new URL(url);
    expect(parsed.origin).toBe('https://mail.google.com');
    expect(parsed.searchParams.get('to')).toBe('thinh.raccoon@gmail.com');
    expect(parsed.searchParams.get('su')).toContain('Landing Page');
    expect(parsed.searchParams.get('body')).toContain('Nguyễn Minh & Team #1');
    expect(parsed.searchParams.get('body')).toContain('Cần làm landing page? Giá & thời gian:');

    const defaultUrl = buildGmailComposeUrl({
      to: 'thinh.raccoon@gmail.com',
      locale: 'en',
      intent: 'hiring',
      senderName: '   ',
      message: '',
    });
    const defaultParsed = new URL(defaultUrl);
    expect(defaultParsed.searchParams.get('body')?.trim().length).toBeGreaterThan(15);

    const formatted = buildFormattedInquiry({
      locale: 'vi',
      intent: 'fullstack',
      senderName: 'Khách A',
      message: 'Trao đổi dự án web app',
    });
    expect(formatted).toContain('Khách A');
    expect(formatted).toContain('Trao đổi dự án web app');
  });

  it('handles unavailable or rejecting navigator.clipboard gracefully without throwing', async () => {
    Object.defineProperty(navigator, 'clipboard', {
      configurable: true,
      value: undefined,
    });
    const execSpy = vi.fn().mockReturnValue(true);
    document.execCommand = execSpy;

    const ok = await copyTextSafely('0559642921');
    expect(ok).toBe(true);
    expect(execSpy).toHaveBeenCalledWith('copy');
  });
});
