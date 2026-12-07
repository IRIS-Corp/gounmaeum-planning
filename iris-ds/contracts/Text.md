# Text

> 원본: iris-ds/IRIS_디자인시스템_v1.0.md 4-34 (Text (글자 유틸 · v1.0.19k CMP1 · 정식 부품)) — 2026-12-06 CMP1~4에서 정식 부품이 됨. JS: iris-ds/components/*.js

### 4-34. Text (글자 유틸 · v1.0.19k CMP1 · 정식 부품)
파일: `components/Text.js` · 클래스는 iris-components.css 맨 위 '글자 단계' 구역. 화면 클래스는 글자 모양(글꼴 · 굵기 · 색)을 갖지 않고 이 클래스를 함께 붙입니다(화면 클래스에는 여백 · 줄임 · 글자 사이 `--iris-ls`만).

| 속성 | 값 → 클래스 | 토큰 |
|---|---|---|
| role | display · title-1 · title-2 · title-3 · heading · body-strong · body · nav · label-strong · label-medium · label · label-emphasis · caption → `.iris-t-<값>` | `--text-<값>`(2-2절 12단계 + label-medium) |
| tone | normal(`.iris-c-normal`, `text-primary` 검정) · secondary · warning · danger(`.iris-c-<값>`, `text-<값>`) · accent(`.iris-c-primary`, `action-primary` 파랑 — 예전 이름 그대로) | 색 토큰 |
| weight | semibold · bold · medium · regular → `.iris-w-<값>`(v1.0.19l bold · medium · regular 더함) | `--font-weight-<값>`(글자 단계 뒤에 두어 굵기만 바꿈) |

- 글자 사이: role 클래스 일부(label 계열 · display · title-3 · heading · body-strong)는 `--iris-ls`를 함께 정합니다. 예전 화면 글자 사이를 그대로 둬야 하는 칸은 그 화면 클래스에서 `--iris-ls`만 정합니다(예: `.iris-gd__h { --iris-ls: inherit }`).
- 쓰는 법: `IRIS.Text role="label" tone="secondary" as="p"` 또는 `class="iris-t-label iris-c-secondary"`.
- v1.0.19k로 옮긴 화면 글자: `.iris-cf__title`(title-1) · `.iris-cf__meta`(label · secondary) · `.iris-cf__h`(body-strong) · `.iris-gd__h`(title-3) · `.iris-cm__t`(body-strong) · `.iris-cm__s`(label · secondary) · `.iris-pf__name`(body-strong · normal) · `.iris-pf__sub`(label · secondary) · `.iris-ntf__h`(title-3 · normal) · `.iris-csv__title`(title-2 · semibold).
