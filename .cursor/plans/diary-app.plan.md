---
name: 나만의 일기장 — 개발 순서
overview: spec.md(화면·DB·RLS)와 api-spec.md(프론트↔Supabase)를 따르는 단계별 구현 계획. AGENTS.md와 충돌 시 AGENTS.md 우선.
todos:
  - id: phase-0-prep
    content: 0단계 — 준비 (Next·env·spec/api-spec 확인)
    status: completed
  - id: phase-1-db
    content: 1단계 — Supabase DB·RLS (entries, spec.md)
    status: completed
    dependencies:
      - phase-0-prep
  - id: phase-2-session
    content: 2단계 — Supabase 클라이언트·세션·보호 라우트
    status: completed
    dependencies:
      - phase-1-db
  - id: phase-3-auth
    content: 3단계 — 인증 UI (signup/login/logout, api-spec §1)
    status: completed
    dependencies:
      - phase-2-session
  - id: phase-4-write
    content: 4단계 — 일기 작성 (api-spec §4)
    status: completed
    dependencies:
      - phase-3-auth
  - id: phase-5-list-detail
    content: 5단계 — 일기 목록·상세 (api-spec §2·§3)
    status: completed
    dependencies:
      - phase-4-write
  - id: phase-6-edit-delete
    content: 6단계 — 일기 수정·삭제 (api-spec §5·§6)
    status: completed
    dependencies:
      - phase-5-list-detail
  - id: phase-7-finish
    content: 7단계 — 마무리 (에러·로딩·metadata·배포)
    status: completed
    dependencies:
      - phase-6-edit-delete
isProject: false
---

# 나만의 일기장 — 개발 순서

아래 순서는 `**spec.md**`(화면·DB·RLS)와 `**api-spec.md**`(프론트↔Supabase 데이터)를 함께 따른다. 구현할 때 호출 형태는 `api-spec.md`의 예시와 맞추면 된다.

`AGENTS.md`와 충돌하면 `**AGENTS.md`**를 우선한다.

---

## 0단계 — 준비

- Next.js(App Router)·TypeScript·Tailwind 프로젝트 생성
- `.env.local`에 Supabase URL·anon 키 등 환경 변수 자리 마련
- `spec.md`에서 페이지 URL·`entries` 스키마 확인
- `api-spec.md`에서 일기 필드·인증 요청/응답 형태 한 번 훑기

---

## 1단계 — Supabase DB·보안 (`spec.md`)

- Supabase 프로젝트 연결
- `public.entries` 테이블 생성 (컬럼·제약·인덱스는 `spec.md`와 동일)
- RLS 활성화: `user_id = auth.uid()` 기준으로 SELECT / INSERT / UPDATE / DELETE
- `updated_at` 자동 갱신 트리거 또는 앱에서 갱신

→ 이후 `api-spec.md`의 목록·상세·작성·수정·삭제가 이 정책 위에서 동작한다.

---

## 2단계 — 앱에서 Supabase·세션 (`api-spec.md` §1 전제)

- `@supabase/supabase-js` + `@supabase/ssr`로 브라우저·서버용 클라이언트 구성
- 미들웨어로 세션 갱신·쿠키 처리 (로그인 후 JWT로 `entries` 접근 가능하게)
- 보호 라우트: `/entries`, `/entries/new`, `/entries/[id]`, `/entries/[id]/edit` — 비로그인 시 `/login` 등으로 (`spec.md`)

---

## 3단계 — 인증 UI (`spec.md` 기능 1 · `api-spec.md` §1)

- `/signup` — `signUp({ email, password })` (`api-spec.md` 1-1)
- `/login` — `signInWithPassword({ email, password })` (`api-spec.md` 1-2)
- 로그아웃 — `signOut()` (`api-spec.md` 1-3)
- 이메일 확인 켜짐 시 `session`이 null일 수 있음 → 안내 문구 또는 리다이렉트 처리
- `/` — 로그인 여부에 따라 `/entries` 또는 로그인 유도 (`spec.md`)

---

## 4단계 — 일기 작성 (`spec.md` 기능 2 · `api-spec.md` §4)

- `/entries/new` 폼: `title`, `body`, `mood`, `entry_date` (`YYYY-MM-DD`)
- `insert` 시 `user_id`는 **현재 로그인 사용자 ID만** (`api-spec.md` 예시와 동일)
- 성공 응답으로 돌아온 `entry`(id 포함)를 이용해 상세 또는 목록으로 이동

---

## 5단계 — 일기 목록·상세 (`spec.md` 기능 3·4 · `api-spec.md` §2·§3)

- `/entries` — `select` + `entry_date` 내림차순 (`api-spec.md` §2)
- `/entries/[id]` — `eq('id', id).single()` , 타인 글은 RLS로 막히면 404 처리 (`api-spec.md` §3)
- `next/link`로 목록 ↔ 상세 연결

---

## 6단계 — 일기 수정·삭제 (`spec.md` 기능 5·6 · `api-spec.md` §5·§6)

- `/entries/[id]/edit` — `update` + 변경 필드 (`api-spec.md` §5)
- 상세(또는 목록)에서 `delete().eq('id', id)` (`api-spec.md` §6)
- 삭제 전 `confirm` 권장 (`spec.md`)
- 삭제 후 목록 등으로 이동

---

## 7단계 — 마무리

- Supabase 에러 시 `error.message` 등 사용자 메시지 (`api-spec.md` “에러(개념)”)
- 빈 목록·로딩 UI 최소 적용
- `metadata`(앱 제목 등) 기본 설정
- 배포: 환경 변수·Supabase Auth 리다이렉트 URL

---

## 한눈에 보는 순서

```
준비(spec·api-spec 확인)
  → DB·RLS(spec)
  → Supabase 클라이언트·세션·보호 라우트(api-spec §1 전제)
  → 회원가입·로그인·로그아웃(api-spec §1)
  → 작성(api-spec §4)
  → 목록·상세(api-spec §2·§3)
  → 수정·삭제(api-spec §5·§6)
  → 에러·메타·배포
```

**이유:** 먼저 DB·RLS로 데이터 경계를 고정한 뒤, 인증 → 일기 CRUD 순으로 쌓으면 중간에 권한 깨짐을 줄이기 쉽다.

---

## 관련 문서


| 파일                      | 역할                          |
| ----------------------- | --------------------------- |
| `spec.md`               | 제품·DB·RLS·라우트               |
| `api-spec.md`           | 요청/응답 형태                    |
| `.cursor/plans/plan.md` | 목업·실구현 분리(0/1/2단계) 상세 실행 계획 |


