/**
 * تلاوة القرآن بصوت الشيخ محمد صديق المنشاوي (مرتل).
 *
 * الصوت يُبث آيةً بآية من cdn.islamic.network (جودة 128kbps — نسخة 64kbps
 * ترد 403 فلا تُستعمل)، فيحتاج الاستماع إلى الإنترنت؛ أما نص السور
 * وتسجيل تلاوة الطفل وعدّاد الحفظ فيعملون دونه.
 *
 * رقم الآية العام في المصحف (1-6236) يُحسب من جدول أعداد آيات السور
 * الـ114 القياسية. آيات السور في التطبيق دون البسملة (تُعرض سطرًا
 * مستقلًا)، إلا الفاتحة فبسملتها آيتها الأولى — والبسملة في المصحف
 * آية مستقلة برقم عام 1 فقط في الفاتحة، لذلك قائمة التشغيل لغير الفاتحة
 * تبدأ بملف البسملة (الآية العامة 1) ثم آيات السورة بالترتيب.
 */
import type { MemSurah } from '../data/quran';

/** عدد آيات كل سورة من السور الـ114 بالترتيب (المجموع 6236 آية). */
export const SURAH_AYAH_COUNTS: readonly number[] = [
  7, 286, 200, 176, 120, 165, 206, 75, 129, 109, 123, 111, 43, 52, 99, 128, 111, 110, 98, 135,
  112, 78, 118, 64, 77, 227, 93, 88, 69, 60, 34, 30, 73, 54, 45, 83, 182, 88, 75, 85,
  54, 53, 89, 59, 37, 35, 38, 29, 18, 45, 60, 49, 62, 55, 78, 96, 29, 22, 24, 13,
  14, 11, 11, 18, 12, 12, 30, 52, 52, 44, 28, 28, 20, 56, 40, 31, 50, 40, 46, 42,
  29, 19, 36, 25, 22, 17, 19, 26, 30, 20, 15, 21, 11, 8, 8, 19, 5, 8, 8, 11,
  11, 8, 3, 9, 5, 4, 7, 3, 6, 3, 5, 4, 5, 6,
];

/** رابط ملف التلاوة لآية معينة (ayahInSurah يبدأ من 1). */
const AUDIO_BASE = 'https://cdn.islamic.network/quran/audio/128/ar.minshawi';

export function ayahAudioUrl(surahNumber: number, ayahInSurah: number): string {
  return `${AUDIO_BASE}/${globalAyahNumber(surahNumber, ayahInSurah)}.mp3`;
}

/** رقم الآية العام في المصحف (1-6236) من رقم السورة ورقم الآية فيها. */
export function globalAyahNumber(surahNumber: number, ayahInSurah: number): number {
  if (surahNumber < 1 || surahNumber > 114) {
    throw new RangeError(`رقم سورة غير صحيح: ${surahNumber}`);
  }
  const count = SURAH_AYAH_COUNTS[surahNumber - 1];
  if (ayahInSurah < 1 || ayahInSurah > count) {
    throw new RangeError(`رقم آية غير صحيح في السورة ${surahNumber}: ${ayahInSurah}`);
  }
  let total = 0;
  for (let i = 0; i < surahNumber - 1; i++) total += SURAH_AYAH_COUNTS[i];
  return total + ayahInSurah;
}

export interface PlaylistItem {
  url: string;
  /** رقم الآية في السورة (0-based) كما تُعرض في الصفحة؛ -1 للبسملة. */
  verseIndex: number;
}

/**
 * قائمة تشغيل السورة كاملة: لغير الفاتحة تبدأ بالبسملة (الآية العامة 1)
 * ثم آيات السورة بالترتيب؛ وللفاتحة آياتها فقط (بسملتها آيتها الأولى).
 */
export function surahPlaylist(surah: MemSurah): PlaylistItem[] {
  const items: PlaylistItem[] = [];
  if (surah.number !== 1) {
    items.push({ url: ayahAudioUrl(1, 1), verseIndex: -1 });
  }
  for (let i = 0; i < surah.verses.length; i++) {
    items.push({ url: ayahAudioUrl(surah.number, i + 1), verseIndex: i });
  }
  return items;
}

export interface QuranAudioCallbacks {
  /** يُستدعى عند بدء كل آية (-1 للبسملة، 0..n-1 للآيات)، وnull عند التوقف أو الانتهاء. */
  onAyah?: (verseIndex: number | null) => void;
  /** يُستدعى عند انتهاء القائمة كاملة. */
  onEnded?: () => void;
  /** يُستدعى عند خطأ تحميل ملف (شبكة أو مصدر) برسالة لطيفة بالفصحى. */
  onError?: (message: string) => void;
}

const LOAD_ERROR_MESSAGE = 'تعذّر تحميل التلاوة — تحقق من الاتصال بالإنترنت ثم أعد المحاولة.';

/** عنصر صوت واحد مشترك لكل تشغيل التلاوة. */
let audio: HTMLAudioElement | null = null;
let playlist: PlaylistItem[] = [];
let playlistIndex = 0;
let callbacks: QuranAudioCallbacks = {};
let stopped = false;

function getAudio(): HTMLAudioElement {
  if (!audio) {
    audio = new Audio();
    audio.preload = 'auto';
    audio.addEventListener('ended', handleEnded);
    audio.addEventListener('error', handleAudioError);
  }
  return audio;
}

function handleEnded(): void {
  if (stopped) return;
  playlistIndex += 1;
  if (playlistIndex < playlist.length) {
    playCurrent();
    return;
  }
  playlist = [];
  callbacks.onAyah?.(null);
  callbacks.onEnded?.();
}

function handleAudioError(): void {
  if (stopped) return;
  stopped = true;
  playlist = [];
  callbacks.onAyah?.(null);
  callbacks.onError?.(LOAD_ERROR_MESSAGE);
}

function playCurrent(): void {
  const item = playlist[playlistIndex];
  if (!item) return;
  const player = getAudio();
  player.src = item.url;
  callbacks.onAyah?.(item.verseIndex);
  player.play().catch(() => {
    if (stopped) return;
    stopped = true;
    playlist = [];
    callbacks.onAyah?.(null);
    callbacks.onError?.(LOAD_ERROR_MESSAGE);
  });
}

function startPlayback(items: PlaylistItem[], cb: QuranAudioCallbacks): void {
  stopQuranAudio();
  stopped = false;
  playlist = items;
  playlistIndex = 0;
  callbacks = cb;
  playCurrent();
}

/** يشغّل آية واحدة بصوت المنشاوي (verseIndex رقمها 0-based كما تُعرض). */
export function playAyah(url: string, verseIndex: number, cb: QuranAudioCallbacks = {}): void {
  startPlayback([{ url, verseIndex }], cb);
}

/** يشغّل السورة كاملة بصوت المنشاوي (مع البسملة أولًا لغير الفاتحة). */
export function playSurah(surah: MemSurah, cb: QuranAudioCallbacks = {}): void {
  startPlayback(surahPlaylist(surah), cb);
}

/** يوقف التلاوة فورًا ويعيد المشغّل إلى حالته الأولى. */
export function stopQuranAudio(): void {
  stopped = true;
  playlist = [];
  playlistIndex = 0;
  if (audio) {
    audio.pause();
    audio.removeAttribute('src');
    audio.load();
  }
  callbacks.onAyah?.(null);
  callbacks = {};
}
