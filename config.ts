export const config = {
  // Site Information
  siteTitle: "EZ PLANET for AIOps 제품 사용자 매뉴얼",
  siteDescription: "제품 매뉴얼",

  // Home Page Content
  homeTitle: "EZ PLANET for AIOps 제품 사용자 매뉴얼",
  homeDescription: "제품 소개 페이지 PoC(Proof of Concept) 중입니다.",

  // Layout Settings
  showThemeToggle: true,
  showPdfExport: true,

  // Menu Order Configuration
  // 카테고리가 표시될 순서와 표시명을 지정합니다. 여기에 없는 카테고리는 마지막에 알파벳 순으로 표시됩니다.
  menuOrder: [
    { displayName: '[EZ PLANET] Getting Started', directory: 'ezp-getting-started' },
    { displayName: '[PoC] Getting Started', directory: 'getting-started' },
    { displayName: '[PoC] Features', directory: 'features' },
    { displayName: '[PoC] About', directory: 'about' },
  ],

  // Hidden Directories Configuration
  // 서비스에서 숨김 처리할 디렉토리 목록을 지정합니다. 이 디렉토리들은 메뉴, 검색, 홈페이지에서 제외됩니다.
  hiddenDirectories: [
    '.template',
  ],
} as const