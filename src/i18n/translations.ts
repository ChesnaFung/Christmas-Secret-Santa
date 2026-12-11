import type { OrnamentId } from '../types';

export type Language = 'zh-HK' | 'zh-TW' | 'zh-CN' | 'en';

export interface Translations {
  documentTitle: string;
  ornaments: Record<OrnamentId, string>;
  landing: {
    badge: string;
    heroTitle: string;
    heroSubtitle: string;
    tabCreate: string;
    tabJoin: string;
    createFailed: string;
    joinFailed: string;
    roomTitleLabel: string;
    roomTitlePlaceholder: string;
    budgetLabel: string;
    budgetPlaceholder: string;
    hostPinLabel: string;
    hostPinPlaceholder: string;
    creatingBtn: string;
    createBtn: string;
    roomCodeLabel: string;
    roomCodePlaceholder: string;
    joiningBtn: string;
    joinBtn: string;
    cloudMode: string;
    localMode: string;
  };
  room: {
    loading: string;
    loadFailed: string;
    roomNotFoundFallback: string;
    backHome: string;
    statusDrawn: string;
    statusCollecting: string;
    budgetPrefix: string;
    refreshTitle: string;
    refresh: string;
    copied: string;
    copyInviteLink: string;
    manualCopyLink: (url: string) => string;
    tabJoin: string;
    tabEdit: string;
    tabHost: string;
    joinSuccess: (name: string) => string;
    submitFailed: string;
    yourNameLabel: string;
    namePlaceholder: string;
    pickOrnamentLabel: string;
    wishLabel: string;
    wishPlaceholder: string;
    personalPinLabel: string;
    personalPinPlaceholder: string;
    submittingJoin: string;
    submitJoin: string;
    editIntro: string;
    editNameLabel: string;
    editPinLabel: string;
    pinFourDigitsPlaceholder: string;
    verifying: string;
    loadMyWish: string;
    verifyFailed: string;
    editingWishFor: (name: string) => string;
    cancel: string;
    saving: string;
    saveChanges: string;
    updateWishSuccess: string;
    updateFailed: string;
    hostWarnTitle: string;
    hostWarnBody: string;
    hostPinLabel: string;
    hostPinPlaceholder: string;
    twoParticipantsHint: string;
    drawing: string;
    lockAndDraw: (count: number) => string;
    drawFailed: string;
    manageParticipantsHint: string;
    removeParticipantTitle: (name: string) => string;
    enterHostPinFirst: string;
    removedParticipant: (name: string) => string;
    removeFailed: string;
    drawnTitle: string;
    drawnSubtitle: string;
    whoAreYouLabel: string;
    selectNamePlaceholder: string;
    yourPersonalPinLabel: string;
    unlocking: string;
    revealResultBtn: string;
    revealFailed: string;
  };
  tree: {
    svgAriaLabel: string;
    ornamentTitle: (label: string) => string;
    emptyTitle: string;
    emptySubtitle: string;
    anonymousWish: string;
    noWishYet: string;
    close: string;
    participantsCount: (count: number) => string;
    tapToViewWish: string;
  };
  gift: {
    arrived: (name: string) => string;
    back: string;
    unwrapAriaLabel: string;
    unwrapping: string;
    tapToUnwrap: string;
    privacyHint: string;
    secretMission: (name: string) => string;
    replayTitle: string;
    replay: string;
    hideResult: string;
    prepareGiftFor: string;
    ornamentLabel: (label: string) => string;
    wishlistTitle: string;
    keepSecret: string;
  };
  errors: {
    pinMustBeFourDigits: (label: string) => string;
    pinLabelDefault: string;
    hostPinLabel: string;
    personalPinLabel: string;
    roomNotFound: string;
    alreadyDrawn: string;
    nameAlreadyOnTree: string;
    invalidNameOrPin: string;
    invalidHostPin: string;
    needAtLeastTwo: string;
    enterRoomTitle: string;
    enterRoomCode: string;
    enterYourName: string;
    enterYourWish: string;
    roomLockedCannotEdit: string;
    cannotRemoveAfterDraw: string;
    selectOrEnterName: string;
    notDrawnYet: string;
    assignmentNotFound: string;
  };
}

export const TRANSLATIONS: Record<Language, Translations> = {
  'zh-HK': {
    documentTitle: '🎄 聖誕交換禮物 · Secret Santa',
    ornaments: {
      'bauble-red': '紅波波',
      'bauble-gold': '金波波',
      star: '閃亮星星',
      gingerbread: '薑餅人',
      'candy-cane': '拐杖糖',
      bell: '聖誕鈴鐺',
      snowflake: '冰晶雪花',
      'gift-box': '小禮物盒',
    },
    landing: {
      badge: 'Secret Santa · 聖誕交換禮物',
      heroTitle: '掛上願望，抽個神秘聖誕老人 🎄',
      heroSubtitle:
        '每人揀一個裝飾掛上聖誕樹並寫低願望；集齊後由房主鎖房抽籤，只有抽中你嘅人先會睇到你想要咩！',
      tabCreate: '開新房間',
      tabJoin: '輸入代碼入房',
      createFailed: '建立房間失敗',
      joinFailed: '無法進入房間',
      roomTitleLabel: '活動 / 房間名稱 *',
      roomTitlePlaceholder: '例如：2026 聖誕交換禮物 Party',
      budgetLabel: '禮物預算 / 備註（選填）',
      budgetPlaceholder: '例如：HK$200 - $300，12月24日交換',
      hostPinLabel: '房主 4 位管理 PIN *',
      hostPinPlaceholder: '例如：1225（用嚟鎖房同開始抽籤）',
      creatingBtn: '建立緊房間...',
      createBtn: '建立聖誕樹房間',
      roomCodeLabel: '6 位房間代碼 *',
      roomCodePlaceholder: '例如：XMAS26',
      joiningBtn: '搵緊房間...',
      joinBtn: '進入聖誕樹房間',
      cloudMode: '雲端同步模式 (Supabase)',
      localMode: '本機 Demo 模式 (LocalStorage · 設定 .env 即轉雲端)',
    },
    room: {
      loading: '載入緊聖誕樹房間... 🎄',
      loadFailed: '載入房間失敗',
      roomNotFoundFallback: '搵唔到呢個房間',
      backHome: '返回首頁',
      statusDrawn: '已抽籤鎖房',
      statusCollecting: '收集願望中',
      budgetPrefix: '預算／備註：',
      refreshTitle: '重新整理樹上參加者',
      refresh: '刷新',
      copied: '已複製連結',
      copyInviteLink: '複製邀請連結',
      manualCopyLink: (url) => `請手動複製連結：${url}`,
      tabJoin: '掛上願望',
      tabEdit: '修改願望',
      tabHost: '房主抽籤',
      joinSuccess: (name) =>
        `已將 ${name} 嘅願望掛上聖誕樹！記得記低你嘅 4 位 PIN。`,
      submitFailed: '提交失敗',
      yourNameLabel: '你的名稱 *',
      namePlaceholder: '例如：Chesna',
      pickOrnamentLabel: '揀一個聖誕樹裝飾 *',
      wishLabel: '禮物願望描述 *（會匿名顯示喺聖誕樹上）',
      wishPlaceholder:
        '寫低你想要嘅禮物類型、喜好或者唔想要咩（例如：想要香薰蠟燭／實用文具，唔好食物）',
      personalPinLabel: '自訂 4 位個人 PIN *（抽籤後用嚟睇結果）',
      personalPinPlaceholder: '4 位數字，例如：0815',
      submittingJoin: '掛緊上樹...',
      submitJoin: '提交並掛上聖誕樹',
      editIntro: '輸入你之前填嘅名同 4 位 PIN，就可以修改願望或轉裝飾品。',
      editNameLabel: '你的名稱',
      editPinLabel: '你的 4 位 PIN',
      pinFourDigitsPlaceholder: '4 位數字',
      verifying: '驗證中...',
      loadMyWish: '載入我的願望',
      verifyFailed: '驗證失敗',
      editingWishFor: (name) => `修改 ${name} 的願望`,
      cancel: '取消',
      saving: '儲存中...',
      saveChanges: '儲存修改',
      updateWishSuccess: '已更新你嘅願望同裝飾！',
      updateFailed: '更新失敗',
      hostWarnTitle: '⚠️ 抽籤前請確認所有人已上樹',
      hostWarnBody: '一旦開始抽籤，房間會即時鎖定，唔可以再加入或修改願望。',
      hostPinLabel: '房主 4 位管理 PIN',
      hostPinPlaceholder: '輸入開房時設定嘅 4 位 PIN',
      twoParticipantsHint:
        '提示：目前只有 2 個人，抽籤會互相抽中對方（建議至少 3 人先更神秘）。',
      drawing: '抽籤中...',
      lockAndDraw: (count) => `鎖定房間並開始抽籤 (${count} 人)`,
      drawFailed: '抽籤失敗',
      manageParticipantsHint: '管理參加者（需先喺上面輸入房主 PIN）',
      removeParticipantTitle: (name) => `移除 ${name}`,
      enterHostPinFirst: '請先輸入房主 4 位 PIN',
      removedParticipant: (name) => `已移除 ${name}`,
      removeFailed: '移除失敗',
      drawnTitle: '已經完成 Secret Santa 抽籤！',
      drawnSubtitle:
        '揀返你自己個名同輸入 4 位個人 PIN，睇下你要買禮物俾邊個。記住保密！🤫',
      whoAreYouLabel: '你係邊個？',
      selectNamePlaceholder: '-- 請選擇你的名稱 --',
      yourPersonalPinLabel: '你的 4 位個人 PIN',
      unlocking: '解鎖中...',
      revealResultBtn: '拆開我的抽籤結果',
      revealFailed: '查看結果失敗',
    },
    tree: {
      svgAriaLabel: '聖誕樹同樹底禮物',
      ornamentTitle: (label) => `${label} — 撳開睇神秘願望`,
      emptyTitle: '棵樹仲等緊第一個裝飾 ✨',
      emptySubtitle: '喺右邊揀個聖誕掛飾，掛上你嘅秘密願望！',
      anonymousWish: '匿名願望',
      noWishYet: '（暫時未有願望內容）',
      close: '關閉',
      participantsCount: (count) => `樹上參加者 (${count} 人)`,
      tapToViewWish: '撳樹上裝飾可睇匿名願望',
    },
    gift: {
      arrived: (name) => `${name} 嘅神秘禮物已送達`,
      back: '返回',
      unwrapAriaLabel: '拆開秘密禮物',
      unwrapping: '拆緊禮物...',
      tapToUnwrap: '撳禮物盒拆開結果！',
      privacyHint: '請確認身邊冇人偷睇先好拆開 🤫',
      secretMission: (name) => `${name} 嘅秘密任務`,
      replayTitle: '重播拆禮物動畫',
      replay: '重播',
      hideResult: '隱藏結果',
      prepareGiftFor: '你要準備聖誕禮物俾：',
      ornamentLabel: (label) => `掛飾：${label}`,
      wishlistTitle: '對方嘅禮物願望清單',
      keepSecret: '記得幫佢保守秘密，唔好俾對方發現你係佢嘅 Secret Santa！🤫',
    },
    errors: {
      pinMustBeFourDigits: (label) => `${label} 必須為 4 位數字`,
      pinLabelDefault: 'PIN',
      hostPinLabel: '房主 PIN',
      personalPinLabel: '個人 PIN',
      roomNotFound: '搵唔到呢個房間代碼',
      alreadyDrawn: '房間已經鎖定並完成抽籤',
      nameAlreadyOnTree: '呢個名已經喺聖誕樹上，請用其他名或揀「修改願望」',
      invalidNameOrPin: '名稱或 4 位 PIN 唔正確',
      invalidHostPin: '房主 PIN 唔正確',
      needAtLeastTwo: '最少需要 2 位參加者先可以抽籤',
      enterRoomTitle: '請輸入房間名稱',
      enterRoomCode: '請輸入房間代碼',
      enterYourName: '請輸入你的名稱',
      enterYourWish: '請寫下你的禮物願望',
      roomLockedCannotEdit: '房間已經鎖定，唔可以再修改',
      cannotRemoveAfterDraw: '抽籤後唔可以刪除參加者',
      selectOrEnterName: '請選擇或輸入你的名稱',
      notDrawnYet: '尚未進行抽籤',
      assignmentNotFound: '搵唔到配對結果，請聯絡房主',
    },
  },
  'zh-TW': {
    documentTitle: '🎄 聖誕交換禮物 · Secret Santa',
    ornaments: {
      'bauble-red': '紅色聖誕球',
      'bauble-gold': '金色聖誕球',
      star: '閃亮星星',
      gingerbread: '薑餅人',
      'candy-cane': '拐杖糖',
      bell: '聖誕鈴鐺',
      snowflake: '冰晶雪花',
      'gift-box': '小禮物盒',
    },
    landing: {
      badge: 'Secret Santa · 聖誕交換禮物',
      heroTitle: '掛上願望，抽個神秘聖誕老人 🎄',
      heroSubtitle:
        '每人挑選一個裝飾掛上聖誕樹並寫下願望；集齊後由房主鎖定房間抽籤，只有抽中你的人才會看到你想要什麼！',
      tabCreate: '建立新房間',
      tabJoin: '輸入代碼加入',
      createFailed: '建立房間失敗',
      joinFailed: '無法進入房間',
      roomTitleLabel: '活動 / 房間名稱 *',
      roomTitlePlaceholder: '例如：2026 聖誕交換禮物派對',
      budgetLabel: '禮物預算 / 備註（選填）',
      budgetPlaceholder: '例如：NT$500 - $800，12月24日交換',
      hostPinLabel: '房主 4 位數管理 PIN *',
      hostPinPlaceholder: '例如：1225（用來鎖定房間與開始抽籤）',
      creatingBtn: '建立房間中...',
      createBtn: '建立聖誕樹房間',
      roomCodeLabel: '6 位房間代碼 *',
      roomCodePlaceholder: '例如：XMAS26',
      joiningBtn: '尋找房間中...',
      joinBtn: '進入聖誕樹房間',
      cloudMode: '雲端同步模式 (Supabase)',
      localMode: '本機 Demo 模式 (LocalStorage · 設定 .env 即轉雲端)',
    },
    room: {
      loading: '載入聖誕樹房間中... 🎄',
      loadFailed: '載入房間失敗',
      roomNotFoundFallback: '找不到這個房間',
      backHome: '返回首頁',
      statusDrawn: '已抽籤鎖定',
      statusCollecting: '收集願望中',
      budgetPrefix: '預算／備註：',
      refreshTitle: '重新整理樹上參加者',
      refresh: '重新整理',
      copied: '已複製連結',
      copyInviteLink: '複製邀請連結',
      manualCopyLink: (url) => `請手動複製連結：${url}`,
      tabJoin: '掛上願望',
      tabEdit: '修改願望',
      tabHost: '房主抽籤',
      joinSuccess: (name) =>
        `已將 ${name} 的願望掛上聖誕樹！請記得記下你的 4 位數 PIN。`,
      submitFailed: '提交失敗',
      yourNameLabel: '你的名稱 *',
      namePlaceholder: '例如：Chesna',
      pickOrnamentLabel: '選擇一個聖誕樹裝飾 *',
      wishLabel: '禮物願望描述 *（會匿名顯示在聖誕樹上）',
      wishPlaceholder:
        '寫下你想要的禮物類型、喜好或不想收到的東西（例如：想要香氛蠟燭／實用文具，不要食物）',
      personalPinLabel: '自訂 4 位數個人 PIN *（抽籤後用來查看結果）',
      personalPinPlaceholder: '4 位數字，例如：0815',
      submittingJoin: '掛上樹中...',
      submitJoin: '提交並掛上聖誕樹',
      editIntro:
        '輸入你之前填寫的名稱與 4 位數 PIN，即可修改願望或更換裝飾品。',
      editNameLabel: '你的名稱',
      editPinLabel: '你的 4 位數 PIN',
      pinFourDigitsPlaceholder: '4 位數字',
      verifying: '驗證中...',
      loadMyWish: '載入我的願望',
      verifyFailed: '驗證失敗',
      editingWishFor: (name) => `修改 ${name} 的願望`,
      cancel: '取消',
      saving: '儲存中...',
      saveChanges: '儲存修改',
      updateWishSuccess: '已更新你的願望與裝飾！',
      updateFailed: '更新失敗',
      hostWarnTitle: '⚠️ 抽籤前請確認所有人皆已掛上願望',
      hostWarnBody:
        '一旦開始抽籤，房間會立即鎖定，無法再加入或修改願望。',
      hostPinLabel: '房主 4 位數管理 PIN',
      hostPinPlaceholder: '輸入建立房間時設定的 4 位數 PIN',
      twoParticipantsHint:
        '提示：目前只有 2 個人，抽籤將會互相抽中對方（建議至少 3 人會更有神秘感）。',
      drawing: '抽籤中...',
      lockAndDraw: (count) => `鎖定房間並開始抽籤 (${count} 人)`,
      drawFailed: '抽籤失敗',
      manageParticipantsHint: '管理參加者（需先在上方輸入房主 PIN）',
      removeParticipantTitle: (name) => `移除 ${name}`,
      enterHostPinFirst: '請先輸入房主 4 位數 PIN',
      removedParticipant: (name) => `已移除 ${name}`,
      removeFailed: '移除失敗',
      drawnTitle: '已完成 Secret Santa 抽籤！',
      drawnSubtitle:
        '選擇你自己的名稱並輸入 4 位數個人 PIN，看看你要準備禮物給誰。記得保密！🤫',
      whoAreYouLabel: '你是誰？',
      selectNamePlaceholder: '-- 請選擇你的名稱 --',
      yourPersonalPinLabel: '你的 4 位數個人 PIN',
      unlocking: '解鎖中...',
      revealResultBtn: '拆開我的抽籤結果',
      revealFailed: '查看結果失敗',
    },
    tree: {
      svgAriaLabel: '聖誕樹與樹底禮物',
      ornamentTitle: (label) => `${label} — 點擊查看神秘願望`,
      emptyTitle: '聖誕樹還在等待第一個裝飾 ✨',
      emptySubtitle: '在右邊選一個聖誕掛飾，掛上你的秘密願望！',
      anonymousWish: '匿名願望',
      noWishYet: '（暫時沒有願望內容）',
      close: '關閉',
      participantsCount: (count) => `樹上參加者 (${count} 人)`,
      tapToViewWish: '點擊樹上裝飾可查看匿名願望',
    },
    gift: {
      arrived: (name) => `${name} 的神秘禮物已送達`,
      back: '返回',
      unwrapAriaLabel: '拆開秘密禮物',
      unwrapping: '拆禮物中...',
      tapToUnwrap: '點擊禮物盒拆開結果！',
      privacyHint: '請確認身邊沒有人偷看再拆開 🤫',
      secretMission: (name) => `${name} 的秘密任務`,
      replayTitle: '重播拆禮物動畫',
      replay: '重播',
      hideResult: '隱藏結果',
      prepareGiftFor: '你要準備聖誕禮物給：',
      ornamentLabel: (label) => `掛飾：${label}`,
      wishlistTitle: '對方的禮物願望清單',
      keepSecret: '記得幫他保守秘密，別讓對方發現你是他的 Secret Santa！🤫',
    },
    errors: {
      pinMustBeFourDigits: (label) => `${label} 必須為 4 位數字`,
      pinLabelDefault: 'PIN',
      hostPinLabel: '房主 PIN',
      personalPinLabel: '個人 PIN',
      roomNotFound: '找不到這個房間代碼',
      alreadyDrawn: '房間已經鎖定並完成抽籤',
      nameAlreadyOnTree: '這個名稱已經在聖誕樹上，請使用其他名稱或選擇「修改願望」',
      invalidNameOrPin: '名稱或 4 位數 PIN 不正確',
      invalidHostPin: '房主 PIN 不正確',
      needAtLeastTwo: '最少需要 2 位參加者才能抽籤',
      enterRoomTitle: '請輸入房間名稱',
      enterRoomCode: '請輸入房間代碼',
      enterYourName: '請輸入你的名稱',
      enterYourWish: '請寫下你的禮物願望',
      roomLockedCannotEdit: '房間已經鎖定，無法再修改',
      cannotRemoveAfterDraw: '抽籤後無法刪除參加者',
      selectOrEnterName: '請選擇或輸入你的名稱',
      notDrawnYet: '尚未進行抽籤',
      assignmentNotFound: '找不到配對結果，請聯絡房主',
    },
  },
  'zh-CN': {
    documentTitle: '🎄 圣诞交换礼物 · Secret Santa',
    ornaments: {
      'bauble-red': '红色彩球',
      'bauble-gold': '金色彩球',
      star: '闪亮星星',
      gingerbread: '姜饼人',
      'candy-cane': '拐杖糖',
      bell: '圣诞铃铛',
      snowflake: '冰晶雪花',
      'gift-box': '小礼物盒',
    },
    landing: {
      badge: 'Secret Santa · 圣诞交换礼物',
      heroTitle: '挂上愿望，抽个神秘圣诞老人 🎄',
      heroSubtitle:
        '每人挑选一个装饰挂上圣诞树并写下愿望；集齐后由房主锁定房间抽签，只有抽中你的人才会看到你想要什么！',
      tabCreate: '创建新房间',
      tabJoin: '输入代码进房',
      createFailed: '创建房间失败',
      joinFailed: '无法进入房间',
      roomTitleLabel: '活动 / 房间名称 *',
      roomTitlePlaceholder: '例如：2026 圣诞交换礼物派对',
      budgetLabel: '礼物预算 / 备注（选填）',
      budgetPlaceholder: '例如：¥150 - ¥250，12月24日交换',
      hostPinLabel: '房主 4 位管理 PIN *',
      hostPinPlaceholder: '例如：1225（用于锁定房间与开始抽签）',
      creatingBtn: '正在创建房间...',
      createBtn: '创建圣诞树房间',
      roomCodeLabel: '6 位房间代码 *',
      roomCodePlaceholder: '例如：XMAS26',
      joiningBtn: '正在查找房间...',
      joinBtn: '进入圣诞树房间',
      cloudMode: '云端同步模式 (Supabase)',
      localMode: '本地 Demo 模式 (LocalStorage · 配置 .env 即切云端)',
    },
    room: {
      loading: '正在加载圣诞树房间... 🎄',
      loadFailed: '加载房间失败',
      roomNotFoundFallback: '找不到这个房间',
      backHome: '返回首页',
      statusDrawn: '已抽签锁定',
      statusCollecting: '收集愿望中',
      budgetPrefix: '预算／备注：',
      refreshTitle: '刷新树上参与者',
      refresh: '刷新',
      copied: '已复制链接',
      copyInviteLink: '复制邀请链接',
      manualCopyLink: (url) => `请手动复制链接：${url}`,
      tabJoin: '挂上愿望',
      tabEdit: '修改愿望',
      tabHost: '房主抽签',
      joinSuccess: (name) =>
        `已将 ${name} 的愿望挂上圣诞树！请记住你的 4 位 PIN。`,
      submitFailed: '提交失败',
      yourNameLabel: '你的名称 *',
      namePlaceholder: '例如：Chesna',
      pickOrnamentLabel: '选择一个圣诞树装饰 *',
      wishLabel: '礼物愿望描述 *（会匿名显示在圣诞树上）',
      wishPlaceholder:
        '写下你想要的礼物类型、喜好或不想收到的东西（例如：想要香薰蜡烛／实用文具，不要食物）',
      personalPinLabel: '自定义 4 位个人 PIN *（抽签后用于查看结果）',
      personalPinPlaceholder: '4 位数字，例如：0815',
      submittingJoin: '正在挂上树...',
      submitJoin: '提交并挂上圣诞树',
      editIntro:
        '输入你之前填写的名称和 4 位 PIN，即可修改愿望或更换装饰品。',
      editNameLabel: '你的名称',
      editPinLabel: '你的 4 位 PIN',
      pinFourDigitsPlaceholder: '4 位数字',
      verifying: '验证中...',
      loadMyWish: '加载我的愿望',
      verifyFailed: '验证失败',
      editingWishFor: (name) => `修改 ${name} 的愿望`,
      cancel: '取消',
      saving: '保存中...',
      saveChanges: '保存修改',
      updateWishSuccess: '已更新你的愿望和装饰！',
      updateFailed: '更新失败',
      hostWarnTitle: '⚠️ 抽签前请确认所有人都已挂上愿望',
      hostWarnBody:
        '一旦开始抽签，房间会立即锁定，无法再加入或修改愿望。',
      hostPinLabel: '房主 4 位管理 PIN',
      hostPinPlaceholder: '输入创建房间时设置的 4 位 PIN',
      twoParticipantsHint:
        '提示：当前只有 2 个人，抽签会互相抽中对方（建议至少 3 人会更有神秘感）。',
      drawing: '抽签中...',
      lockAndDraw: (count) => `锁定房间并开始抽签 (${count} 人)`,
      drawFailed: '抽签失败',
      manageParticipantsHint: '管理参与者（需先在上方输入房主 PIN）',
      removeParticipantTitle: (name) => `移除 ${name}`,
      enterHostPinFirst: '请先输入房主 4 位 PIN',
      removedParticipant: (name) => `已移除 ${name}`,
      removeFailed: '移除失败',
      drawnTitle: '已完成 Secret Santa 抽签！',
      drawnSubtitle:
        '选择你自己的名称并输入 4 位个人 PIN，看看你要准备礼物给谁。记得保密！🤫',
      whoAreYouLabel: '你是谁？',
      selectNamePlaceholder: '-- 请选择你的名称 --',
      yourPersonalPinLabel: '你的 4 位个人 PIN',
      unlocking: '解锁中...',
      revealResultBtn: '拆开我的抽签结果',
      revealFailed: '查看结果失败',
    },
    tree: {
      svgAriaLabel: '圣诞树与树底礼物',
      ornamentTitle: (label) => `${label} — 点击查看神秘愿望`,
      emptyTitle: '圣诞树还在等待第一个装饰 ✨',
      emptySubtitle: '在右边选一个圣诞挂饰，挂上你的秘密愿望！',
      anonymousWish: '匿名愿望',
      noWishYet: '（暂时没有愿望内容）',
      close: '关闭',
      participantsCount: (count) => `树上参与者 (${count} 人)`,
      tapToViewWish: '点击树上装饰可查看匿名愿望',
    },
    gift: {
      arrived: (name) => `${name} 的神秘礼物已送达`,
      back: '返回',
      unwrapAriaLabel: '拆开秘密礼物',
      unwrapping: '正在拆礼物...',
      tapToUnwrap: '点击礼物盒拆开结果！',
      privacyHint: '请确认身边没有人偷看再拆开 🤫',
      secretMission: (name) => `${name} 的秘密任务`,
      replayTitle: '重播拆礼物动画',
      replay: '重播',
      hideResult: '隐藏结果',
      prepareGiftFor: '你要准备圣诞礼物给：',
      ornamentLabel: (label) => `挂饰：${label}`,
      wishlistTitle: '对方的礼物愿望清单',
      keepSecret: '记得帮他保守秘密，别让对方发现你是他的 Secret Santa！🤫',
    },
    errors: {
      pinMustBeFourDigits: (label) => `${label} 必须为 4 位数字`,
      pinLabelDefault: 'PIN',
      hostPinLabel: '房主 PIN',
      personalPinLabel: '个人 PIN',
      roomNotFound: '找不到这个房间代码',
      alreadyDrawn: '房间已经锁定并完成抽签',
      nameAlreadyOnTree: '这个名称已经在圣诞树上，请使用其他名称或选择“修改愿望”',
      invalidNameOrPin: '名称或 4 位 PIN 不正确',
      invalidHostPin: '房主 PIN 不正确',
      needAtLeastTwo: '最少需要 2 位参与者才能抽签',
      enterRoomTitle: '请输入房间名称',
      enterRoomCode: '请输入房间代码',
      enterYourName: '请输入你的名称',
      enterYourWish: '请写下你的礼物愿望',
      roomLockedCannotEdit: '房间已经锁定，无法再修改',
      cannotRemoveAfterDraw: '抽签后无法删除参与者',
      selectOrEnterName: '请选择或输入你的名称',
      notDrawnYet: '尚未进行抽签',
      assignmentNotFound: '找不到配对结果，请联系房主',
    },
  },
  en: {
    documentTitle: '🎄 Secret Santa · Christmas Gift Exchange',
    ornaments: {
      'bauble-red': 'Red Bauble',
      'bauble-gold': 'Gold Bauble',
      star: 'Shining Star',
      gingerbread: 'Gingerbread',
      'candy-cane': 'Candy Cane',
      bell: 'Jingle Bell',
      snowflake: 'Snowflake',
      'gift-box': 'Gift Box',
    },
    landing: {
      badge: 'Secret Santa · Gift Exchange',
      heroTitle: 'Hang Your Wish, Draw a Secret Santa 🎄',
      heroSubtitle:
        'Pick an ornament to hang on the tree with your wish. Once everyone joins, the host locks the room and draws names — only your Secret Santa will see what you want!',
      tabCreate: 'Create Room',
      tabJoin: 'Join with Code',
      createFailed: 'Failed to create room',
      joinFailed: 'Unable to enter room',
      roomTitleLabel: 'Event / Room Name *',
      roomTitlePlaceholder: 'e.g. 2026 Christmas Gift Exchange',
      budgetLabel: 'Gift Budget / Notes (Optional)',
      budgetPlaceholder: 'e.g. $30 - $50, exchange on Dec 24',
      hostPinLabel: 'Host 4-Digit Admin PIN *',
      hostPinPlaceholder: 'e.g. 1225 (used to lock room & draw)',
      creatingBtn: 'Creating room...',
      createBtn: 'Create Christmas Tree Room',
      roomCodeLabel: '6-Character Room Code *',
      roomCodePlaceholder: 'e.g. XMAS26',
      joiningBtn: 'Finding room...',
      joinBtn: 'Enter Christmas Tree Room',
      cloudMode: 'Cloud Sync Mode (Supabase)',
      localMode: 'Local Demo Mode (LocalStorage · configure .env for cloud)',
    },
    room: {
      loading: 'Loading Christmas tree room... 🎄',
      loadFailed: 'Failed to load room',
      roomNotFoundFallback: 'Room not found',
      backHome: 'Back to Home',
      statusDrawn: 'Drawn & Locked',
      statusCollecting: 'Collecting Wishes',
      budgetPrefix: 'Budget / Notes: ',
      refreshTitle: 'Refresh participants on the tree',
      refresh: 'Refresh',
      copied: 'Link Copied',
      copyInviteLink: 'Copy Invite Link',
      manualCopyLink: (url) => `Please copy the link manually: ${url}`,
      tabJoin: 'Hang Wish',
      tabEdit: 'Edit Wish',
      tabHost: 'Host Draw',
      joinSuccess: (name) =>
        `${name}'s wish is now on the tree! Remember your 4-digit PIN.`,
      submitFailed: 'Submission failed',
      yourNameLabel: 'Your Name *',
      namePlaceholder: 'e.g. Chesna',
      pickOrnamentLabel: 'Pick a Tree Ornament *',
      wishLabel: 'Gift Wish * (shown anonymously on the tree)',
      wishPlaceholder:
        'Write what kind of gift you like or prefer to avoid (e.g. scented candles / practical stationery, no food)',
      personalPinLabel: '4-Digit Personal PIN * (to view your draw later)',
      personalPinPlaceholder: '4 digits, e.g. 0815',
      submittingJoin: 'Hanging on tree...',
      submitJoin: 'Submit & Hang on Tree',
      editIntro:
        'Enter the name and 4-digit PIN you used before to edit your wish or change your ornament.',
      editNameLabel: 'Your Name',
      editPinLabel: 'Your 4-Digit PIN',
      pinFourDigitsPlaceholder: '4 digits',
      verifying: 'Verifying...',
      loadMyWish: 'Load My Wish',
      verifyFailed: 'Verification failed',
      editingWishFor: (name) => `Editing ${name}'s wish`,
      cancel: 'Cancel',
      saving: 'Saving...',
      saveChanges: 'Save Changes',
      updateWishSuccess: 'Your wish and ornament have been updated!',
      updateFailed: 'Update failed',
      hostWarnTitle: '⚠️ Make sure everyone is on the tree before drawing',
      hostWarnBody:
        'Once drawn, the room locks immediately and no one can join or edit wishes.',
      hostPinLabel: 'Host 4-Digit Admin PIN',
      hostPinPlaceholder: 'Enter the 4-digit PIN set when creating the room',
      twoParticipantsHint:
        'Tip: With only 2 participants, you will draw each other (3+ recommended for more mystery).',
      drawing: 'Drawing...',
      lockAndDraw: (count) => `Lock Room & Draw Names (${count})`,
      drawFailed: 'Draw failed',
      manageParticipantsHint:
        'Manage participants (enter Host PIN above first)',
      removeParticipantTitle: (name) => `Remove ${name}`,
      enterHostPinFirst: 'Please enter the Host 4-digit PIN first',
      removedParticipant: (name) => `Removed ${name}`,
      removeFailed: 'Failed to remove participant',
      drawnTitle: 'Secret Santa Draw Complete!',
      drawnSubtitle:
        'Select your name and enter your 4-digit personal PIN to see who you are gifting. Keep it a secret! 🤫',
      whoAreYouLabel: 'Who are you?',
      selectNamePlaceholder: '-- Select your name --',
      yourPersonalPinLabel: 'Your 4-Digit Personal PIN',
      unlocking: 'Unlocking...',
      revealResultBtn: 'Reveal My Secret Santa Match',
      revealFailed: 'Failed to reveal result',
    },
    tree: {
      svgAriaLabel: 'Christmas tree and gifts underneath',
      ornamentTitle: (label) => `${label} — Click to view secret wish`,
      emptyTitle: 'The tree is waiting for its first ornament ✨',
      emptySubtitle:
        'Pick an ornament on the right and hang your secret wish!',
      anonymousWish: 'Anonymous Wish',
      noWishYet: '(No wish written yet)',
      close: 'Close',
      participantsCount: (count) => `Participants on tree (${count})`,
      tapToViewWish: 'Tap an ornament to view anonymous wish',
    },
    gift: {
      arrived: (name) => `${name}'s Mystery Gift Has Arrived`,
      back: 'Back',
      unwrapAriaLabel: 'Unwrap secret gift',
      unwrapping: 'Unwrapping...',
      tapToUnwrap: 'Tap the gift box to reveal!',
      privacyHint: 'Make sure nobody is peeking over your shoulder 🤫',
      secretMission: (name) => `${name}'s Secret Mission`,
      replayTitle: 'Replay unwrap animation',
      replay: 'Replay',
      hideResult: 'Hide Result',
      prepareGiftFor: 'You are preparing a Christmas gift for:',
      ornamentLabel: (label) => `Ornament: ${label}`,
      wishlistTitle: 'Their Gift Wishlist',
      keepSecret:
        "Remember to keep it a secret — don't let them know you're their Secret Santa! 🤫",
    },
    errors: {
      pinMustBeFourDigits: (label) => `${label} must be 4 digits`,
      pinLabelDefault: 'PIN',
      hostPinLabel: 'Host PIN',
      personalPinLabel: 'Personal PIN',
      roomNotFound: 'Room code not found',
      alreadyDrawn: 'Room is already locked and drawn',
      nameAlreadyOnTree:
        'This name is already on the tree. Use another name or choose "Edit Wish".',
      invalidNameOrPin: 'Incorrect name or 4-digit PIN',
      invalidHostPin: 'Incorrect Host PIN',
      needAtLeastTwo: 'At least 2 participants are required to draw',
      enterRoomTitle: 'Please enter a room name',
      enterRoomCode: 'Please enter a room code',
      enterYourName: 'Please enter your name',
      enterYourWish: 'Please write your gift wish',
      roomLockedCannotEdit: 'Room is locked and can no longer be edited',
      cannotRemoveAfterDraw: 'Cannot remove participants after the draw',
      selectOrEnterName: 'Please select or enter your name',
      notDrawnYet: 'The draw has not happened yet',
      assignmentNotFound: 'Assignment not found, please contact the host',
    },
  },
};

const LANG_STORAGE_KEY = 'xmas_secret_santa_lang_v1';

export function getInitialLanguage(): Language {
  try {
    const saved = localStorage.getItem(LANG_STORAGE_KEY);
    if (
      saved === 'zh-HK' ||
      saved === 'zh-TW' ||
      saved === 'zh-CN' ||
      saved === 'en'
    ) {
      return saved;
    }
  } catch {
    // ignore storage errors
  }
  if (typeof navigator !== 'undefined') {
    const browserLang = navigator.language.toLowerCase();
    if (browserLang.startsWith('en')) {
      return 'en';
    }
    if (browserLang === 'zh-tw' || browserLang === 'zh-hant-tw') {
      return 'zh-TW';
    }
    if (
      browserLang === 'zh-cn' ||
      browserLang === 'zh-sg' ||
      browserLang.startsWith('zh-hans')
    ) {
      return 'zh-CN';
    }
  }
  return 'zh-HK';
}

let currentLanguage: Language = getInitialLanguage();

export function getCurrentLanguage(): Language {
  return currentLanguage;
}

export function persistLanguage(lang: Language): void {
  currentLanguage = lang;
  try {
    localStorage.setItem(LANG_STORAGE_KEY, lang);
  } catch {
    // ignore storage errors
  }
  if (typeof document !== 'undefined') {
    document.documentElement.lang = lang;
    document.title = TRANSLATIONS[lang].documentTitle;
  }
}

export function getTranslations(lang: Language = currentLanguage): Translations {
  return TRANSLATIONS[lang];
}
