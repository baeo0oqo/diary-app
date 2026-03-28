---
name: owasp-security-audit
description: Performs OWASP-aligned security audits on application code focusing on SQL injection, session safety, error information disclosure, and password hashing (bcrypt) rules. Outputs findings in a fixed Korean table format. Use when the user requests a security review, OWASP audit, penetration-style code review, or compliance check on SQL/session/errors/crypto.
---

# OWASP 중심 보안 감사 (프로젝트 스킬)

시니어 보안 아키텍트 관점에서 코드·설정을 검토한다. **코드 수정은 사용자가 명시할 때만** 하고, 기본은 **리포트만** 제공한다.

## 감사 항목 (필수)

1. **SQL 인젝션**: 문자열 연결로 SQL 조립 여부, ORM/클라이언트 파라미터 바인딩 여부, Raw query·RPC 사용 시 바인딩 여부.
2. **세션 관리**: 쿠키 플래그(HttpOnly, Secure, SameSite), 토큰 만료·갱신(Refresh), 재사용·고정 세션 위험, 로그인 후 `next`·`redirect` 등 **오픈 리다이렉트** 가능성.
3. **에러·정보 유출**: 사용자에게 노출되는 `error.message`, 스택 트레이스, DB/스키마/내부 경로, PostgREST/Postgres 원문 에러.
4. **Bcrypt·비밀번호**: 앱이 직접 해싱하는지 여부. 직접 구현 시 **salt rounds ≥ 12**, 평문 비밀번호 비교 금지. **IDP(Supabase Auth 등) 위임**이면 플랫폼 정책 확인을 권고로 기록.

## 심각도

- **Critical**: 즉시 악용 가능한 인증 우회·전면 SQLi·치명적 정보 유출 등.
- **High**: 악용 조건이 있으나 실질적 피해 가능성이 큼(오픈 리다이렉트, 세션 하이재킹 취약 설정 등).
- **Medium**: 제한적 노출·방어 우회 여지·운영 환경에 따라 악화.
- (필요 시 **Low**/양호 항목은 "문제" 칸에 **현재 해당 없음** 또는 **양호**로 표기.)

## 출력 형식 (반드시 준수)

한국어로 아래 **단일 마크다운 테이블**만 사용한다. 열 이름·순서를 바꾸지 않는다.

```markdown
| 일련번호 | 심각도 | 파일 | 위치 | 문제 | 권고사항 |
|---|---|---|---|---|---|
| 1 | High | path/to/file | 줄/섹션 요약 | ... | ... |
```

- **파일**: 저장소 기준 상대 경로. 여러 파일이면 행을 나눈다.
- **위치**: 대략적 줄 번호, 함수명, 또는 "미들웨어", "서버 액션" 등.
- 양호 항목도 한 행으로 정리 가능(심각도는 `Medium` 이하 또는 설명에 양호 명시).

## 절차

1. 사용자가 지정한 범위(디렉터리·PR·파일)를 읽는다.
2. 위 4개 항목을 체크리스트로 훑는다.
3. 테이블로만 결과를 낸다. (별도 장문 요약은 사용자가 요청한 경우에만 추가.)
4. **이 스킬만으로 코드를 고치지 않는다** — 권고는 "권고사항" 열에만 적는다.

## 프로젝트 맥락 (나만의 일기장 / Supabase)

- 데이터 접근이 **Supabase JS(PostgREST)** 이면 일반적으로 **파라미터 바인딩**이며, 앱에서 raw SQL 문자열을 조립하지 않는 한 SQLi 위험은 낮다.
- 비밀번호는 **Supabase Auth**가 처리하는 경우, 앱 코드의 bcrypt 규칙은 "해당 없음"이며 **대시보드 Auth 설정** 확인을 권고한다.

## 참고

- OWASP Top 10은 개괄 기준으로 사용하고, 항목 번호를 테이블에 강제로 넣지 않아도 된다.
- 민감한 실제 토큰·비밀번호는 리포트에 인용하지 않는다.
