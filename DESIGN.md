# 계룡산 모임 — DESIGN.md (getdesign.md · Claude Warm Editorial 적용)

> `getdesign.md`의 **Claude (Warm Editorial)** 디자인 시스템을 계룡산 모임(역사·문화 답사 & 계족산 황톳길)의 정체성에 맞게 적용한 디자인 명세서입니다.

## 1. Visual Theme & Atmosphere
- **핵심 무드**: `따뜻한 한지·양피지(Parchment)` · `인문 서재(Literary Editorial)` · `황토·테라코타의 온기`
- **시각적 철학**:
  - 차가운 순백(`#FFFFFF`)이나 기계적인 블루/퍼플 그라데이션을 배제하고, 눈이 편안한 **웜 파치먼트(`#F5F4ED`)**와 **아이보리 크림(`#FAF9F5`)**의 미세한 명도 차이로 계층을 나눕니다.
  - 계룡산의 고즈넉한 품격과 **계족산 황톳길**의 자연스러운 온기를 담은 **테라코타 클레이(`#C96442`)**를 유일한 브랜드 포인트 컬러로 절제해 사용합니다.
  - 무거운 그림자 대신 **정교한 1px 헤어라인 경계선(`#E5E2D9`)**과 넉넉한 여백으로 정갈한 잡지 같은 완성도를 만듭니다.

## 2. Color Palette & Roles
| 역할 | 토큰 이름 | HEX 코드 | 사용처 |
|---|---|---|---|
| **메인 캔버스** | Warm Parchment | `#F5F4ED` | 전체 페이지 기본 배경 |
| **카드 / 상승 표면** | Ivory Cream | `#FAF9F5` | 카드, 인사말 박스, FAQ 아코디언 |
| **교차 섹션 배경** | Warm Sand | `#EDEAE0` | 섹션 구분 배경, 태그 배경 |
| **주 텍스트 (Ink)** | Anthropic Charcoal | `#141413` | 제목, 강조 문구, 로고, 다크 배너 배경 |
| **본문 텍스트** | Olive Charcoal | `#3D3D3A` | 본문, 인사말 텍스트 |
| **보조 텍스트** | Warm Stone | `#6B6A64` | 부제, 캡션, 설명문 |
| **브랜드 포인트** | Terracotta Clay | `#C96442` | 인덱스 라벨, 강조 포인트, 호버 보더, 배지 |
| **포인트 호버** | Deep Terracotta | `#B55333` | 버튼·링크 호버 상태 |
| **카카오 CTA** | Kakao Yellow | `#FEE500` (글자 `#191919`) | 카카오톡 오픈채팅 대표 참여 버튼 |
| **경계선** | Hairline Stone | `#E5E2D9` | 모든 카드 및 섹션 구분선 (`1px solid`) |

## 3. Typography Rules
- **제목 (Display & Section Headings)**: `Noto Serif KR` (Weight 500~700, `letter-spacing: -0.03em`) — 인문·역사 커뮤니티의 깊이와 품격을 전달
- **본문 및 UI (Body & Controls)**: `Pretendard` (Weight 400~600, `line-height: 1.78`) — 모바일과 PC 모두에서 편안한 장문 가독성
- **인사말 본문**: 문단별 첫 줄 들여쓰기(`text-indent: 1em`) 적용

## 4. Component Stylings & Elevation
- **Elevation (깊이감)**: 과도한 `box-shadow`를 쓰지 않고, 배경(`#F5F4ED`) 위의 밝은 카드(`#FAF9F5`) + `1px solid #E5E2D9` 테두리로 차분하게 띄웁니다.
- **Buttons**: 터치 친화적 최소 높이 `48px` 이상, 둥근 필(`999px`) 또는 절제된 라운드(`10px`), 차콜 잉크(`#141413`) 및 카카오 옐로우(`#FEE500`) 대비
- **Cards**: `16px` 라운드, 넉넉한 내부 패딩(`28px~36px`), 호버 시 테라코타(`#C96442`) 보더로 은은하게 반응

## 5. Do's and Don'ts
- **Do**: 충분한 섹션 상하 여백(`76px~104px`), 명확한 세리프/산세리프 대비, 따뜻한 톤 일관성 유지
- **Don't**: 차가운 회색(`#E5E7EB`)이나 원색 파랑/보라 그라데이션 사용 금지, 모바일 가로 스크롤 금지

## 6. Responsive Behavior
- **모바일 우선(Mobile-First)**: 최대 폭 `1040px`, 스마트폰에서 1열 스택 및 48px+ 터치 영역 보장, `768px` 이상에서 2~3열 에디토리얼 그리드로 확장
