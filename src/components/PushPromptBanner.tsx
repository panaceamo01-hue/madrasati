import { useEffect, useState } from 'react';
import { getDailyPushState, subscribeDailyPush } from '../lib/dailyPush';
import { isStandalone } from '../lib/pwaInstall';

/**
 * بطاقة «فعّل الإشعارات»: تظهر لمن حمّل التطبيق وثبّته (وضع مستقل، أو
 * لحظة التثبيت نفسها) وما زال إشعار الصباح غير مفعّل على جهازه.
 *
 * تطلب الإذن وتشترك في إشعار آية وحديث وحكمة اليوم (08:00 كل صباح).
 * زر «لاحقًا» يؤجلها 7 أيام فقط، ولا تظهر أبدًا إن كان الإشعار مفعّلًا
 * أو مرفوضًا من المتصفح أو غير مدعوم. التفعيل من الإعدادات يبقى متاحًا
 * دائمًا لمن أغلق البطاقة.
 */

const DISMISSED_KEY = 'madrasati:push-prompt-dismissed:v1';
const REMIND_AFTER_MS = 7 * 24 * 60 * 60 * 1000;

function dismissedRecently(): boolean {
  try {
    const raw = localStorage.getItem(DISMISSED_KEY);
    if (!raw) return false;
    return Date.now() - Number(raw) < REMIND_AFTER_MS;
  } catch {
    return false;
  }
}

function dismiss(): void {
  try {
    localStorage.setItem(DISMISSED_KEY, String(Date.now()));
  } catch {
    /* نتجاهل. */
  }
}

export function PushPromptBanner() {
  const [visible, setVisible] = useState(false);
  const [justInstalled, setJustInstalled] = useState(false);
  const [busy, setBusy] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const onInstalled = () => setJustInstalled(true);
    window.addEventListener('appinstalled', onInstalled);
    return () => window.removeEventListener('appinstalled', onInstalled);
  }, []);

  useEffect(() => {
    let cancelled = false;
    async function check() {
      if (!isStandalone() && !justInstalled) return;
      if (dismissedRecently()) return;
      const state = await getDailyPushState();
      if (!cancelled && (state === 'unsubscribed' || state === 'error')) {
        setVisible(true);
      }
    }
    void check();
    return () => {
      cancelled = true;
    };
  }, [justInstalled]);

  if (!visible) return null;

  async function handleEnable() {
    if (busy) return;
    setBusy(true);
    setFailed(false);
    const state = await subscribeDailyPush();
    setBusy(false);
    if (state === 'subscribed' || state === 'denied') {
      setVisible(false);
      return;
    }
    // 'error' أو 'unsupported': نبقي البطاقة مع ملاحظة، والتفعيل من
    // الإعدادات يبقى بديلًا.
    setFailed(true);
  }

  function handleLater() {
    dismiss();
    setVisible(false);
  }

  return (
    <section className="push-prompt-banner" role="status" aria-label="تفعيل إشعارات الصباح">
      <span className="reminder-emoji" aria-hidden="true">
        🔔
      </span>
      <div className="reminder-copy">
        <strong>فعّل الإشعارات ليصلك كل صباح آية وحديث وحكمة اليوم</strong>
        <p>
          إشعار واحد كل صباح (08:00)، حتى لو كان التطبيق مغلقًا، والضغط عليه يفتح صفحة حكمة اليوم.
        </p>
        {failed && <p>تعذّر التفعيل من هنا، جرّب من الإعدادات (قسم «إشعار آية وحديث وحكمة اليوم»).</p>}
      </div>
      <div className="reminder-actions">
        <button className="btn primary small" onClick={() => void handleEnable()} disabled={busy}>
          {busy ? 'جارٍ التفعيل…' : 'فعّل الإشعارات 🔔'}
        </button>
        <button className="btn ghost small" onClick={handleLater}>
          لاحقًا
        </button>
      </div>
    </section>
  );
}
