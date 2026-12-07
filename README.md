# 옮긴이

영어 원서를 읽고(엶) · 내 한국어로 옮기고(옮) · 단어와 생각을 모으는(앎) 웹앱.

## 파일
- `index.html` — 화면 뼈대
- `style.css` — 디자인 (색·글자 크기는 여기서)
- `app.js` — 기능 (데이터는 이 기기 브라우저의 IndexedDB에 저장)
- `_worker.js` — Cloudflare 중간 서버 (DeepL · OpenAI 키를 숨기는 곳)

## 연결된 것
| 기능 | 어디서 | 키 |
|---|---|---|
| 사전 | Free Dictionary API (브라우저에서 바로) | 필요 없음 |
| 책 검색 | Google Books API (브라우저에서 바로) | 필요 없음 |
| 사진 → 글자 (OCR) | Tesseract.js (브라우저 안에서) | 필요 없음 |
| 번역 줄 · 사전 뜻 한국어 | DeepL → `_worker.js` | `DEEPL_KEY` |
| AI 해석 · 대체 표현 | OpenAI → `_worker.js` | `OPENAI_KEY`, `OPENAI_MODEL` |

키가 없어도 앱은 돌아가고, 해당 자리에 "(연결 전)"이라고 떠.

## 배포 (Cloudflare Pages · Git 연결)
1. Cloudflare 대시보드 → Workers & Pages → Create → **Pages** → Connect to Git → 이 저장소
2. Build command: 비워 두기 · Build output directory: `/`
3. Settings → Variables and Secrets 에 `DEEPL_KEY`, `OPENAI_KEY`, `OPENAI_MODEL` 을 **Secret** 으로 추가 → 다시 배포

## 데이터 초기화
주소 뒤에 `?reset` 을 붙여 열면 이 기기에 저장된 데이터가 지워지고 샘플로 돌아가.
