# 나만의 일기장 — 제품 스펙 (Phase 1)

AI·개발자가 구현할 때 이 문서와 `AGENTS.md`를 함께 기준으로 삼는다.

---

## 프로젝트 개요

| 항목 | 내용 |
|------|------|
| 이름 | 나만의 일기장 |
| 목적 | 개인용 일기 작성·조회·수정·삭제를 할 수 있는 웹 앱 |
| 대상 | 로그인한 본인만 자신의 일기에 접근 (타 사용자 데이터 비노출) |

---

## 기술 스택

| 영역 | 선택 |
|------|------|
| 프레임워크 | Next.js (App Router, `app/` 디렉터리) |
| 언어 | TypeScript |
| 스타일 | Tailwind CSS |
| 데이터·인증 | Supabase (Auth, Postgres, Row Level Security) |

---

## Phase 1 기능 목록 (요약)

1. 회원가입 / 로그인 / 로그아웃 (Supabase Auth, 이메일+비밀번호)
2. 일기 작성 (제목, 본문, 기분 선택)
3. 일기 목록 조회 (날짜순 리스트)
4. 일기 상세 조회
5. 일기 수정
6. 일기 삭제

---

## 기능별 상세

### 1. 회원가입 / 로그인 / 로그아웃

**동작**

- **회원가입**: 이메일·비밀번호를 입력해 계정을 만든다. Supabase Auth가 이메일 확인을 요구하도록 할지(Confirm email)는 프로젝트 설정에 따른다. 스펙에서는 “이메일+비밀번호 가입”을 전제로 한다.
- **로그인**: 기존 계정으로 세션을 만든다.
- **로그아웃**: 클라이언트 세션을 종료하고, 비로그인 상태로 만든다.

**페이지 경로 (예시)**

- `/signup` — 회원가입 폼
- `/login` — 로그인 폼

**Supabase**

- `supabase.auth.signUp`, `signInWithPassword`, `signOut`
- 세션은 Supabase 클라이언트·쿠키(또는 SSR용 `@supabase/ssr` 패턴)로 유지

---

### 2. 일기 작성

**동작**

- 로그인한 사용자만 접근 가능하다.
- **제목**(필수), **본문**(필수 또는 빈 문자열 허용 여부는 구현 시 하나로 정하되, 스키마는 `NOT NULL` + 빈 문자열 허용 가능), **기분**을 선택한다.
- 저장 시 `entries` 테이블에 `user_id`는 현재 로그인 사용자로 자동 설정한다.

**페이지 경로 (예시)**

- `/entries/new` — 작성 폼

**Supabase**

- `entries` 테이블에 `insert` (RLS로 본인 `user_id`만 허용)

---

### 3. 일기 목록 조회

**동작**

- 로그인한 사용자 **본인의 일기**만 표시한다.
- **날짜순**: `entry_date` 기준 내림차순(최신 날짜 먼저)을 기본으로 한다. (오름차순이 필요하면 설정으로 확장 가능.)

**페이지 경로 (예시)**

- `/entries` — 목록 (카드/리스트 형태 자유)

**Supabase**

- `entries`에 대해 `select`, `user_id`가 현재 사용자와 일치하는 행만 RLS로 보이게 함

---

### 4. 일기 상세 조회

**동작**

- 특정 `id`의 일기 한 건을 읽는다.
- 본인 글이 아니면 접근 불가(404 또는 권한 없음).

**페이지 경로 (예시)**

- `/entries/[id]` — 상세

**Supabase**

- `select` 단건, RLS로 본인 데이터만 조회 가능

---

### 5. 일기 수정

**동작**

- 상세와 동일하게 본인 글만 수정 가능.
- 제목, 본문, 기분, 필요 시 **기록일(`entry_date`)** 을 수정할 수 있다.

**페이지 경로 (예시)**

- `/entries/[id]/edit` — 수정 폼  
  (또는 상세 페이지에 인라인 편집 — 구현 선택, 스펙상 “수정 가능”만 요구)

**Supabase**

- `update` on `entries`, RLS로 `user_id = auth.uid()` 인 행만

---

### 6. 일기 삭제

**동작**

- 본인 일기만 삭제 가능.
- 삭제 전 확인(confirm)을 띄우는 것을 권장한다.

**페이지 경로 (예시)**

- 상세 페이지(`/entries/[id]`)에서 삭제 버튼 → 동일 경로에서 처리  
  또는 목록에서 삭제 액션

**Supabase**

- `delete` on `entries`, RLS 동일

---

## DB 테이블 스키마 — `public.entries`

Supabase Postgres 기준. `auth.users`는 Supabase가 제공.

| 컬럼 | 타입 | 제약 | 설명 |
|------|------|------|------|
| `id` | `uuid` | `PRIMARY KEY`, `DEFAULT gen_random_uuid()` | 일기 고유 ID |
| `user_id` | `uuid` | `NOT NULL`, `REFERENCES auth.users(id) ON DELETE CASCADE` | 작성자 |
| `title` | `text` | `NOT NULL` | 제목 |
| `body` | `text` | `NOT NULL` | 본문 (빈 문자열 허용 가능) |
| `mood` | `text` | `NOT NULL` | 기분 값 (앱에서 선택지로 제한; DB는 문자열 저장) |
| `entry_date` | `date` | `NOT NULL` | 일기 **기록일**(목록 정렬·표시용) |
| `created_at` | `timestamptz` | `NOT NULL`, `DEFAULT now()` | 생성 시각 |
| `updated_at` | `timestamptz` | `NOT NULL`, `DEFAULT now()` | 수정 시각 (트리거로 자동 갱신 권장) |

**인덱스 (권장)**

- `(user_id, entry_date DESC)` — 목록 조회용

**RLS (요지)**

- `SELECT` / `INSERT` / `UPDATE` / `DELETE` 모두 `user_id = auth.uid()` 인 행만 허용.

---

## 페이지 구조 (`app/` 디렉터리 기준 라우트)

경로는 구현 시 그룹 `(auth)` 등으로 나눌 수 있으나, **URL 기준**으로 다음을 둔다.

| 경로 | 설명 |
|------|------|
| `/` | 로그인 시 `/entries` 등으로 리다이렉트, 비로그인 시 `/login` 또는 랜딩+로그인 링크 |
| `/login` | 로그인 |
| `/signup` | 회원가입 |
| `/entries` | 일기 목록 (날짜순) |
| `/entries/new` | 일기 작성 |
| `/entries/[id]` | 일기 상세 (+ 삭제 진입점) |
| `/entries/[id]/edit` | 일기 수정 |

**보호 라우트**

- `/entries`, `/entries/new`, `/entries/[id]`, `/entries/[id]/edit`는 로그인 필요. 미들웨어 또는 레이아웃에서 세션 검사.

---

## Phase 1에서 다루지 않는 것 (참고)

- 공개 일기, 공유 링크, 댓글
- 이미지 첨부·검색·태그 (필요 시 Phase 2)

---

## 문서 우선순위

스펙과 `AGENTS.md`가 충돌하면 **`AGENTS.md`**를 우선한다.
