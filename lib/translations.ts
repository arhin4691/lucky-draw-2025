// Translation system for bilingual support

export const translations = {
  en: {
    // Header
    appTitle: 'Lucky Draw Roll Pair',
    languageToggle: '中文',
    
    // Input Section
    participantsTitle: 'Participants',
    addParticipant: 'Add Participant',
    participantPlaceholder: 'Enter name...',
    removeParticipant: 'Remove',
    prizesTitle: 'Number of Prizes',
    prizesPlaceholder: 'Enter number of prizes...',
    
    // Settings
    duplicateMode: 'Allow Duplicates',
    duplicateModeHelp: 'Allow participants to win multiple prizes',
    
    // Drawing
    drawButton: 'Draw',
    drawing: 'Drawing...',
    redrawButton: 'Redraw Prize',
    redrawing: 'Redrawing...',
    nameSlot: 'Name',
    prizeSlot: 'Prize',
    
    // Results
    resultsTitle: 'Results',
    noResults: 'No draws yet',
    winner: 'Winner',
    prize: 'Prize',
    
    // Actions
    restart: 'Restart',
    reset: 'Reset All',
    confirm: 'Confirm',
    cancel: 'Cancel',
    
    // Modals
    restartTitle: 'Confirm Restart',
    restartMessage: 'This will reshuffle the remaining pools and reset the current drawing. Continue?',
    resetTitle: 'Confirm Reset',
    resetMessage: 'This will clear ALL data (names, prizes, results). Are you sure?',
    
    // Errors
    errorNoParticipants: 'Please add at least one participant',
    errorNoPrizes: 'Please enter number of prizes',
    errorInvalidPrizes: 'Number of prizes must be greater than 0',
    errorNoAvailableParticipants: 'No more participants available',
    errorNoAvailablePrizes: 'No more prizes available',
  },
  zh: {
    // Header
    appTitle: '聖誕大抽獎',
    languageToggle: 'EN',
    
    // Input Section
    participantsTitle: '參加者',
    addParticipant: '新增參加者',
    participantPlaceholder: '輸入姓名...',
    removeParticipant: '移除',
    prizesTitle: '獎品數量',
    prizesPlaceholder: '輸入獎品數量...',
    
    // Settings
    duplicateMode: '允許重複中獎',
    duplicateModeHelp: '允許參加者贏得多個獎品',
    
    // Drawing
    drawButton: '抽獎',
    drawing: '抽獎中...',
    redrawButton: '重抽獎品',
    redrawing: '重抽中...',
    nameSlot: '姓名',
    prizeSlot: '獎品',
    
    // Results
    resultsTitle: '抽獎結果',
    noResults: '尚未抽獎',
    winner: '得獎者',
    prize: '獎品',
    
    // Actions
    restart: '重新開始',
    reset: '重置全部',
    confirm: '確認',
    cancel: '取消',
    
    // Modals
    restartTitle: '確認重新開始',
    restartMessage: '這將重新洗牌剩餘的獎池並重置當前抽獎。是否繼續？',
    resetTitle: '確認重置',
    resetMessage: '這將清除所有數據（姓名、獎品、結果）。確定要繼續嗎？',
    
    // Errors
    errorNoParticipants: '請至少新增一位參加者',
    errorNoPrizes: '請輸入獎品數量',
    errorInvalidPrizes: '獎品數量必須大於 0',
    errorNoAvailableParticipants: '沒有更多可用的參加者',
    errorNoAvailablePrizes: '沒有更多可用的獎品',
  },
};

export type TranslationKey = keyof typeof translations.en;
