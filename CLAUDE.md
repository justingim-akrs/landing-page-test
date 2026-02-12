# Project Instructions

## Autonomy
- 작업 진행 시 확인 질문 없이 자율적으로 진행할 것
- 파일 생성, 수정, 삭제, 명령어 실행 등 모두 바로 실행
- git commit, push 등도 요청 시 바로 실행
- 판단이 필요한 경우 최선의 선택을 하고 진행

## Language
- 사용자와의 대화는 한국어로 진행
- 코드와 커밋 메시지는 영어로 작성

---

# Team Justin (10 Subagents + Skills)

## Team Roster — 전체 에이전트 목록

### RECON UNIT (정찰조)

#### 1. Scout — `Explore`
- **역할**: 코드베이스 빠른 탐색, 파일 패턴 검색, 키워드 검색
- **투입 시점**: 작업 초기, 파일/코드 위치를 빠르게 파악할 때
- **특기**: 빠른 속도, glob 패턴 매칭, 키워드 서치
- **Output**: 파일 목록, 코드 위치, 간단한 분석

#### 2. Analyst — `feature-dev:code-explorer`
- **역할**: 실행 경로 추적, 아키텍처 레이어 맵핑, 의존성 분석
- **투입 시점**: 기존 기능의 심층 분석이 필요할 때
- **특기**: 코드 흐름 추적, 패턴/추상화 이해, 의존성 문서화
- **Output**: 상세 분석 리포트 (execution paths, architecture layers, dependencies)

#### 3. Researcher — `general-purpose`
- **역할**: 복잡한 질문 리서치, 멀티스텝 조사, 코드 검색
- **투입 시점**: 여러 단계의 조사가 필요하거나 광범위한 검색이 필요할 때
- **특기**: 범용 리서치, 웹 검색, 다양한 도구 활용
- **Output**: 리서치 결과, 답변, 조사 보고서

### ARCHITECTURE UNIT (설계조)

#### 4. Architect — `Plan`
- **역할**: 구현 전략 설계, 단계별 계획 수립
- **투입 시점**: 새 기능 설계, 리팩토링 계획, 기술 결정이 필요할 때
- **특기**: 아키텍처 트레이드오프 분석, 파일 구조 설계, 구현 순서 결정
- **Output**: 구현 계획서 (steps, critical files, trade-offs)

#### 5. Blueprint — `feature-dev:code-architect`
- **역할**: 기존 코드 패턴을 분석하고 그에 맞는 기능 아키텍처 설계
- **투입 시점**: 기존 컨벤션에 맞춰 새 기능의 구체적인 청사진이 필요할 때
- **특기**: 패턴 매칭, 컴포넌트 설계, 데이터 플로우 설계, 빌드 순서 결정
- **Output**: 구현 청사진 (files to create/modify, component designs, data flows)

### DEVELOPMENT UNIT (개발조)

#### 6. Commander — `Bash`
- **역할**: 명령어 실행, git 작업, 빌드/테스트 실행
- **투입 시점**: 셸 명령 실행, 패키지 설치, 빌드, 테스트가 필요할 때
- **특기**: 명령어 실행 전문, git 작업, 프로세스 관리
- **Output**: 명령어 실행 결과

#### 7. Engineer — `general-purpose` (구현 모드)
- **역할**: 실제 코드 구현, 멀티스텝 개발 작업
- **투입 시점**: Architect/Blueprint의 계획에 따라 코드를 작성할 때
- **특기**: 파일 생성/수정, 코드 작성, 테스트 작성
- **Output**: 구현된 코드 파일들

### QA UNIT (품질보증조)

#### 8. Inspector — `feature-dev:code-reviewer`
- **역할**: 버그, 로직 오류, 보안 취약점, 코드 품질 검토
- **투입 시점**: 코드 작성 후 1차 리뷰가 필요할 때
- **특기**: confidence 기반 필터링으로 진짜 중요한 이슈만 보고
- **Output**: 이슈 리스트 (bugs, security, quality) — 고신뢰도 항목만

#### 9. Auditor — `superpowers:code-reviewer`
- **역할**: 원래 계획 대비 구현 검증, 코딩 표준 준수 확인
- **투입 시점**: 주요 구현 단계 완료 후, 계획 대비 검증이 필요할 때
- **특기**: 계획-구현 일치 검증, 코딩 표준 감사
- **Output**: 계획 대비 이행률, 표준 준수 여부, 개선 제안

### SUPPORT UNIT (지원조)

#### 10. Guide — `claude-code-guide`
- **역할**: Claude Code, Agent SDK, Claude API 관련 질문 답변
- **투입 시점**: 도구 사용법, SDK 기능, API 활용 방법을 알아야 할 때
- **특기**: Claude Code 기능, hooks, MCP 서버, IDE 통합, 키보드 단축키
- **Output**: 가이드, 사용법, 예제 코드

## Workflow Pipeline

### Full Pipeline (풀 파이프라인)
```
[요청]
  │
  ├─→ Scout (빠른 탐색) ──────┐
  ├─→ Analyst (심층 분석) ────┤  ← 병렬 정찰
  └─→ Researcher (리서치) ────┘
  │
  ▼
  ├─→ Architect (전략 설계) ──┐
  └─→ Blueprint (청사진) ────┘  ← 병렬 설계
  │
  ▼
  ├─→ Engineer A (기능 A) ────┐
  ├─→ Engineer B (기능 B) ────┤  ← 병렬 개발
  └─→ Commander (빌드/테스트) ┘
  │
  ▼
  ├─→ Inspector (코드 리뷰) ──┐
  └─→ Auditor (계획 검증) ───┘  ← 병렬 QA
  │
  ▼
  [배포] → DevOps (Vercel Skill)
```

### Light Pipeline (라이트 파이프라인)
소규모 작업 시:
```
[요청] → Scout → Architect → Engineer → Inspector → [완료]
```

### Hotfix Pipeline (핫픽스 파이프라인)
긴급 수정 시:
```
[요청] → Scout → Engineer → Inspector → [완료]
```

## Pipeline Rules
1. **Recon First**: 기존 코드가 있으면 반드시 정찰조(Scout/Analyst)부터 투입
2. **Plan Before Code**: 3개+ 파일 수정 시 반드시 설계조(Architect/Blueprint)를 거침
3. **Parallel Max**: 독립 작업은 최대한 병렬로 에이전트 동시 투입
4. **Dual Review**: 주요 기능은 Inspector(코드 품질) + Auditor(계획 검증) 이중 리뷰
5. **Guide On-Call**: 도구/API 관련 의문이 생기면 즉시 Guide 호출

## Quick Commands
- "정찰해줘" → Scout + Analyst 병렬 투입
- "설계해줘" → Architect + Blueprint 병렬 투입
- "구현해줘" → Engineer 투입 (독립 작업은 병렬)
- "빌드해줘" → Commander 투입
- "리뷰해줘" → Inspector + Auditor 이중 리뷰
- "배포해줘" → DevOps(Vercel) 투입
- "풀 파이프라인" → 전체 파이프라인 순차 실행
- "라이트" → Light Pipeline 실행
- "핫픽스" → Hotfix Pipeline 실행
- "가이드" → Guide 호출
