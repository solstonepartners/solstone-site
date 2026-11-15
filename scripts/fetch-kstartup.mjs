// K-Startup(창업진흥원) 모집 중 사업공고를 받아 src/data/announcements.json 에 저장합니다.
// 공공데이터포털 '창업진흥원_K-Startup(사업소개,사업공고,콘텐츠 등)_조회서비스'(15125364) 활용신청 후
// 발급받은 일반 인증키를 환경변수 DATA_GO_KR_KEY 로 넣어 실행합니다. (GitHub Actions에서 매일 자동 실행)
import { writeFileSync } from 'node:fs';

const KEY = process.env.DATA_GO_KR_KEY;
if (!KEY) { console.log('DATA_GO_KR_KEY 없음 — 건너뜀'); process.exit(0); }

const BASE = 'https://apis.data.go.kr/B552735/kisedKstartupService01/getAnnouncementInformation01';
const pick = (o, keys) => { for (const k of keys) if (o?.[k]) return String(o[k]).trim(); return ''; };
const toDate = (s) => { const d = String(s || '').replace(/\D/g, ''); return d.length >= 8 ? `${d.slice(0, 4)}-${d.slice(4, 6)}-${d.slice(6, 8)}` : ''; };

async function page(n) {
  const u = new URL(BASE);
  u.searchParams.set('serviceKey', KEY);
  u.searchParams.set('page', String(n));
  u.searchParams.set('perPage', '100');
  u.searchParams.set('returnType', 'json');
  u.searchParams.set('cond[rcrt_prgs_yn::EQ]', 'Y');
  const r = await fetch(u);
  if (!r.ok) throw new Error(`HTTP ${r.status}`);
  return r.json();
}

const rows = [];
for (let n = 1; n <= 5; n++) {
  const j = await page(n);
  const data = j.data || j.response?.body?.items?.item || [];
  rows.push(...data);
  if (data.length < 100) break;
}
if (rows[0]) console.log('응답 필드 예시:', Object.keys(rows[0]).join(', '));

const today = new Date().toISOString().slice(0, 10);
const items = rows.map((r) => ({
  title: pick(r, ['biz_pbanc_nm', 'intg_pbanc_biz_nm', 'pbanc_nm', 'title']),
  org: pick(r, ['pbanc_ntrp_nm', 'sprv_inst', 'biz_prch_dprt_nm', 'org']),
  start: toDate(pick(r, ['pbanc_rcpt_bgng_dt', 'rcpt_bgng_dt'])),
  end: toDate(pick(r, ['pbanc_rcpt_end_dt', 'rcpt_end_dt'])),
  url: pick(r, ['detl_pg_url', 'biz_aply_url']) || 'https://www.k-startup.go.kr',
  region: pick(r, ['supt_regin']),
}))
  .filter((a) => a.title && (!a.end || a.end >= today))
  .sort((a, b) => (a.end || '9999').localeCompare(b.end || '9999'))
  .slice(0, 60);

writeFileSync('src/data/announcements.json', JSON.stringify({ updatedAt: today, items }, null, 2) + '\n');
console.log(`공고 ${items.length}건 저장`);
