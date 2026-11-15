// 빌드 결과의 내부 링크(/ko/... 등)를 상대 경로로 바꿉니다.
// → 정식 도메인, github.io 임시 주소, PC에서 파일로 열기 모두 같은 결과로 보입니다.
import { readdirSync, readFileSync, writeFileSync, statSync } from 'node:fs';
import { join, relative, dirname } from 'node:path';

const root = 'dist';
const walk = (d) => readdirSync(d).flatMap((f) => { const p = join(d, f); return statSync(p).isDirectory() ? walk(p) : [p]; });
const rel = (fromDir, target) => {
  let [path, frag] = target.split('#');
  if (path === '' || path.endsWith('/')) path += 'index.html';
  const r = relative(fromDir, join(root, path.replace(/^\//, ''))) || 'index.html';
  return r + (frag !== undefined ? '#' + frag : '');
};
for (const file of walk(root)) {
  if (!/\.(html|css)$/.test(file)) continue;
  const dir = dirname(file);
  let s = readFileSync(file, 'utf8');
  if (file.endsWith('.html')) s = s.replace(/(href|src)="(\/(?!\/)[^"]*)"/g, (_, a, t) => `${a}="${rel(dir, t)}"`);
  s = s.replace(/url\((\/(?!\/)[^)]+)\)/g, (_, t) => `url(${rel(dir, t)})`);
  writeFileSync(file, s);
}
console.log('내부 링크를 상대 경로로 변환했습니다.');
