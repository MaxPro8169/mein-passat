// Gleicht die Wartungseinträge zwischen iPhone, iPad und PC ab.
// Nutzt Konto und Tabelle "items" von Nexus: jeder Eintrag ist eine Zeile mit k = "passat".
{
// Beide Werte sind öffentlich. Die Zugriffsregeln (RLS) in Supabase lassen jeden nur an seine eigenen Zeilen.
const ADRESSE = 'https://gzepowmkqbkyjthtpyxz.supabase.co';
const SCHLUESSEL = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imd6ZXBvd21rcWJreWp0aHRweXh6Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTcyNTE1MzcsImV4cCI6MjExMjgyNzUzN30.6WsywedDa8Lm7hcQ6ZjDzfiyRnztDsjemiTZpIGV8j0';
const LAGER = 'passat.auth', ART = 'passat';

const $ = id => document.getElementById(id), { stand, sichern, melde } = window.Passat;
const c = window.supabase.createClient(ADRESSE, SCHLUESSEL, { auth: { storageKey: LAGER, persistSession: true, autoRefreshToken: true, detectSessionInUrl: false } });
const gemerkt = () => { try { return !!localStorage.getItem(LAGER); } catch { return false; } };

function zeige(was) {
  $('anmeldung').hidden = was !== 'aus'; $('angemeldet').hidden = was === 'aus';
  $('abstatus').textContent = {
    laeuft: 'Wird abgeglichen …',
    ok: `Abgeglichen um ${new Date().toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit' })} Uhr.`,
    offline: 'Kein Internet. Deine Einträge sind hier gespeichert und werden später abgeglichen.',
    fehler: 'Der Abgleich hat nicht geklappt. Deine Einträge sind hier gespeichert, die App versucht es weiter.'
  }[was] || '';
}

/* ---------- Zusammenführen: pro Eintrag gewinnt die neuere Änderung, fehlende Felder werden ergänzt ---------- */
const nurDaten = ({ upd, neu, ...rest }) => rest;
const gleich = (a, b) => Object.keys({ ...a, ...b }).every(k => (a[k] ?? '') === (b[k] ?? ''));
function uebernimm(zeilen) {
  for (const z of zeilen) {
    if (z.del) continue;
    const id = z.id.slice(ART.length + 1), hier = stand[id], dort = z.data || {};
    if (hier?.neu && hier.upd > z.upd) { stand[id] = { ...dort, ...hier }; continue; }
    const beide = { ...nurDaten(hier || {}), ...dort };
    stand[id] = gleich(beide, dort) ? { ...beide, upd: z.upd } : { ...beide, upd: z.upd + 1, neu: 1 };
  }
}

let laeuft = false, nochmal = false;
async function abgleichen() {
  if (laeuft) { nochmal = true; return; }
  laeuft = true;
  try {
    const { data: { session } } = await c.auth.getSession();
    if (!session) return zeige(gemerkt() ? 'offline' : 'aus');
    if (!navigator.onLine) return zeige('offline');
    zeige('laeuft');
    // Erst holen, dann hochladen: ein leeres Gerät überschreibt so nichts
    const { data, error } = await c.from('items').select('id,data,upd,del').eq('k', ART);
    if (error) throw error;
    uebernimm(data); sichern();
    const neu = Object.entries(stand).filter(([, v]) => v.neu);
    if (neu.length) {
      const { error } = await c.from('items').upsert(neu.map(([id, v]) => ({ user_id: session.user.id, id: `${ART}_${id}`, k: ART, data: nurDaten(v), upd: v.upd, del: false })), { onConflict: 'user_id,id' });
      if (error) throw error;
      for (const [id, v] of neu) if (stand[id] === v) delete v.neu; // inzwischen nochmal geändert? Dann bleibt es vorgemerkt
      sichern(); melde('Gespeichert, auch für deine anderen Geräte.');
    }
    zeige('ok');
  } catch (e) {
    console.warn('Abgleich', e); zeige(navigator.onLine ? 'fehler' : 'offline');
  } finally {
    laeuft = false;
    if (nochmal) { nochmal = false; bald(); }
  }
}
let uhr; const bald = () => { clearTimeout(uhr); uhr = setTimeout(abgleichen, 500); };

/* ---------- Anmelden ---------- */
const fehlertext = m => /invalid login/i.test(m) ? 'E-Mail oder Passwort ist falsch.'
  : /not confirmed/i.test(m) ? 'Tippe zuerst auf den Link in der Bestätigungs-Mail.'
  : /rate limit|too many/i.test(m) ? 'Zu viele Versuche. Warte ein paar Minuten.'
  : /fetch|network|load failed/i.test(m) ? 'Keine Verbindung. Versuch es gleich nochmal.' : 'Anmelden hat nicht geklappt: ' + m;
$('anmeldung').onsubmit = async e => {
  e.preventDefault(); const f = e.target, knopf = f.querySelector('button');
  knopf.disabled = true; $('anmeldefehler').textContent = '';
  const { error } = await c.auth.signInWithPassword({ email: f.email.value.trim(), password: f.pw.value });
  knopf.disabled = false;
  if (error) $('anmeldefehler').textContent = fehlertext(error.message || ''); else f.reset();
};
let selbst = false;
$('abmelden').onclick = async () => { selbst = true; await c.auth.signOut({ scope: 'local' }); selbst = false; }; // nur dieses Gerät, Nexus bleibt angemeldet
$('jetzt').onclick = abgleichen;

let kanal = null;
c.auth.onAuthStateChange((was, sitzung) => setTimeout(() => {
  if (sitzung) {
    // Live: eine Änderung am Handy erscheint sofort am PC
    kanal ||= c.channel('passat-' + sitzung.user.id).on('postgres_changes', { event: '*', schema: 'public', table: 'items', filter: 'k=eq.' + ART }, bald).subscribe();
    bald();
  } else {
    if (kanal) { c.removeChannel(kanal); kanal = null; }
    zeige(gemerkt() ? 'offline' : 'aus');
    if (was === 'SIGNED_OUT') $('anmeldefehler').textContent = selbst ? 'Abgemeldet. Deine Einträge bleiben auf diesem Gerät.' : 'Du wurdest abgemeldet. Deine Einträge sind noch da, melde dich einfach neu an.';
  }
}));

addEventListener('passat-neu', () => gemerkt() && bald());
addEventListener('online', () => gemerkt() && bald());
addEventListener('offline', () => gemerkt() && zeige('offline'));
document.addEventListener('visibilitychange', () => document.visibilityState === 'visible' && gemerkt() && bald());
setInterval(() => document.visibilityState === 'visible' && gemerkt() && abgleichen(), 60000);
}
