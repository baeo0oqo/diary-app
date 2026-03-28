| 일련번호 | 심각도 | 파일 | 위치 | 문제 | 권고사항 |
|---|---|---|---|---|---|
| 1 | High | frontend/app/login/page.tsx | `nextPath`(`searchParams.get("next")`), `handleSubmit` 내 `router.push(nextPath)` | 로그인 성공 후 쿼리 `next` 값으로 이동하며, 절대경로·외부 URL(`https://…`, `//host`) 등에 대한 검증이 없어 오픈 리다이렉트(피싱 연계)가 가능할 수 있음 | 허용 목록(예: 동일 출처 상대 경로만, `/`로 시작하고 `//` 금지)으로 검증하거나 고정 경로로만 이동 |
| 2 | Medium | frontend/app/entries/page.tsx | 오류 분기(약 22–26행) | Supabase/PostgREST `error.message`를 그대로 UI에 노출해 스키마·제약·내부 메시지가 사용자에게 전달될 수 있음 | 사용자용 일반 문구로 매핑하고, 원문은 서버 로그 등에만 기록 |
| 3 | Medium | frontend/app/entries/actions.ts | `createEntry`/`updateEntry`의 `return { error: error.message }`, `deleteEntry`의 `throw new Error(error.message)` | DB/API 오류 원문이 폼 상태·예외로 전달됨 | 코드·코드 기반 메시지로 치환; `deleteEntry`는 throw 대신 안전한 반환 패턴 검토 |
| 4 | Medium | frontend/components/DeleteEntryButton.tsx | `catch`에서 `err.message`를 `alert` | 서버 액션 실패 시 PostgREST 원문이 알림으로 노출될 수 있음(액션과 결합) | 사용자용 문구만 표시하고 상세는 로깅 |
| 5 | Medium | frontend/app/login/page.tsx, frontend/app/signup/page.tsx | `setError(signError.message)` | GoTrue/클라이언트 인증 오류 메시지를 그대로 표시; 설정에 따라 계정 존재 여부 등 힌트가 될 수 있음 | 일반화된 로그인 실패 문구 사용 및 Supabase Auth 응답 처리 정책 검토 |
| 6 | Medium | frontend/middleware.ts | 보호 경로 미인증 시 리다이렉트 응답에 쿠키 복사(약 44–46행) | `cookies.set(name, value)`만 사용 시 `HttpOnly`·`Secure`·`SameSite` 등 기존 옵션이 반영되지 않을 수 있어 세션 쿠키 속성이 의도와 달라질 위험 | Supabase SSR 미들웨어 권장 예제처럼 `options`까지 전달하거나, 세션 갱신 후 리다이렉트 패턴을 공식 문서와 일치시킴 |
| 7 | Low | frontend 앱 소스 일반 | `.from()`·`.insert()`·`.update()`·`.eq()` 등 | 문자열 연결로 SQL을 조립하는 코드 없음; PostgREST 바인딩 사용으로 앱 레벨 SQLi 위험은 낮음 | RPC·raw SQL 도입 시에도 파라미터 바인딩 유지 |
| 8 | Low | (해당 없음) | bcrypt 직접 구현 | 비밀번호 해싱은 앱에서 직접 수행하지 않고 Supabase Auth에 위임 | Supabase 대시보드 Auth(비밀번호 정책·해시·세션 만료) 설정을 정기적으로 확인 |
