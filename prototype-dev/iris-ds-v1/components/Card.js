/*! IRIS 부품 · Card (IRIS 전용)
 * 공통 동작은 _core.js를 씁니다(_core.js: Based on Wanted Montage (montage-web) · MIT License · © Wanted Lab).
 * 동작 · 접근성: 칸 묶음(div) · 머리(Head: 제목 + 설명 + 오른쪽 동작) · 제목은 h2(as로 바꿈)
 * 모양: iris-components.css 클래스(.iris-card, --subtle/--fill/--paysum/--done, __head(--bar/--gap/--tight/--send), __title, __desc, __help, __more) + IRIS 토큰만.
 * 변형 토큰(그 카드에만): --card-p · --card-r · --card-mt · --card-mb · 제목 --card-title-font
 * v1.0.19l CMP2: variant="org-pane"(조직 옆 패널 카드 = 테두리 1px line-subtle)
 * v1.0.19k CMP1: 화면이 쓰던 .iris-card 클래스를 정식 부품으로(모양 그대로)
 */
(window.IRIS_QUEUE = window.IRIS_QUEUE || []).push(function (IRIS, u) {
  IRIS.define('Card', { tag: 'div', base: 'iris-card', enums: { variant: { subtle: 'iris-card--subtle', fill: 'iris-card--fill', paysum: 'iris-card--paysum', done: 'iris-card--done', 'org-pane': 'iris-card--org-pane', setup: 'iris-card--setup' } } });
  IRIS.define('Card.Head', { tag: 'div', base: 'iris-card__head', bools: { bar: 'iris-card__head--bar', gap: 'iris-card__head--gap', tight: 'iris-card__head--tight', send: 'iris-card__head--send' } });
  IRIS.define('Card.Title', { tag: 'h2', base: 'iris-card__title' });
  IRIS.define('Card.Desc', { tag: 'p', base: 'iris-card__desc' });
  IRIS.define('Card.Help', { tag: 'p', base: 'iris-card__help' });
  IRIS.define('Card.More', { tag: 'div', base: 'iris-card__more' });
  /* v1.0.19n CMP3: 화면이 그리던 모양을 이 부품의 변형(--) · 칸(__)으로 — 화면 클래스는 배치만(문서 4-36). 같은 클래스를 화면 HTML에 바로 붙여 씀(클래스 계약). 25개 */
  IRIS.define('Card.Look', { tag: 'div', base: '', enums: { look: { '--fl-eta': 'iris-card--fl-eta', '__cf-apprtext': 'iris-card__cf-apprtext', '__cf-bar': 'iris-card__cf-bar', '__cf-dot': 'iris-card__cf-dot', '__cf-logrow--warn': 'iris-card__cf-logrow--warn', '__cf-logt': 'iris-card__cf-logt', '__cf-s': 'iris-card__cf-s', '__cf-sent': 'iris-card__cf-sent', '__cf-stop': 'iris-card__cf-stop', '__cf-tile': 'iris-card__cf-tile', '__cf-todo': 'iris-card__cf-todo', '__de-note': 'iris-card__de-note', '__fd-row': 'iris-card__fd-row', '__fd-v': 'iris-card__fd-v', '__fd-v--strong': 'iris-card__fd-v--strong', '__set-todo': 'iris-card__set-todo', '__cd-name': 'iris-card__cd-name', '__cd-stat': 'iris-card__cd-stat', '__scf-big': 'iris-card__scf-big', '__scf-line--tot': 'iris-card__scf-line--tot', '__scf-rows': 'iris-card__scf-rows', '__scf-v': 'iris-card__scf-v', '__scf-who': 'iris-card__scf-who', '__sfd-ribsum': 'iris-card__sfd-ribsum' } } });
});
