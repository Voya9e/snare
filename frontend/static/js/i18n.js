/* Snare UI localization. English source strings are the fallback catalog. */
(() => {
  'use strict';
  // Each entry contains [Simplified Chinese, Traditional Chinese].
  const messages = {
    "Dashboard": ["概览", "總覽"],
    "Queue": ["下载队列", "下載佇列"],
    "Download Queue": ["下载队列", "下載佇列"],
    "Archive": ["文件归档", "檔案封存"],
    "Cookie Profiles": ["Cookie 配置", "Cookie 設定檔"],
    "Settings": ["设置", "設定"],
    "Connecting…": ["正在连接…", "正在連線…"],
    "Disk": ["磁盘", "磁碟"],
    "New Download": ["新建下载", "新增下載"],
    "URL": ["链接", "連結"],
    "https://youtube.com/watch?v=… or any supported URL": ["https://youtube.com/watch?v=… 或其他支持的链接", "https://youtube.com/watch?v=… 或其他支援的連結"],
    "Tool": ["下载工具", "下載工具"],
    "Auto-detect": ["自动识别", "自動偵測"],
    "Cookie Profile": ["Cookie 配置", "Cookie 設定檔"],
    "None": ["无", "無"],
    "Quality (yt-dlp)": ["画质（yt-dlp）", "畫質（yt-dlp）"],
    "Best available": ["最佳可用画质", "最佳可用畫質"],
    "Best video+audio": ["最佳视频与音频", "最佳影片與音訊"],
    "Max 1080p": ["最高 1080p", "最高 1080p"],
    "Max 720p": ["最高 720p", "最高 720p"],
    "Smallest file": ["最小文件", "最小檔案"],
    "Options": ["选项", "選項"],
    "Audio only (MP3)": ["仅音频（MP3）", "僅音訊（MP3）"],
    "Download English subtitles": ["下载英文字幕", "下載英文字幕"],
    "Cancel": ["取消", "取消"],
    "Enqueue": ["加入队列", "加入佇列"],
    "Job Log": ["任务日志", "工作記錄"],
    "Loading…": ["正在加载…", "載入中…"],
    "Preview": ["预览", "預覽"],
    "⬇ Download": ["⬇ 下载", "⬇ 下載"],
    "Confirm": ["确认", "確認"],
    "Total Jobs": ["任务总数", "工作總數"],
    "Running": ["下载中", "下載中"],
    "Queued": ["排队中", "排隊中"],
    "Completed": ["已完成", "已完成"],
    "Errors": ["失败", "失敗"],
    "Disk Free": ["可用磁盘空间", "可用磁碟空間"],
    "Recent Activity": ["最近活动", "近期活動"],
    "View all →": ["查看全部 →", "查看全部 →"],
    "No downloads yet — click New Download to start": ["暂无下载，点击“新建下载”开始", "目前沒有下載。按一下「新增下載」開始"],
    "Status": ["状态", "狀態"],
    "Progress": ["进度", "進度"],
    "Created": ["创建时间", "建立時間"],
    "No jobs": ["暂无任务", "目前沒有工作"],
    "View log": ["查看日志", "查看記錄"],
    "Delete": ["删除", "刪除"],
    "Job cancelled": ["任务已取消", "工作已取消"],
    "Cancel failed: ": ["取消失败：", "取消失敗："],
    "Job removed": ["任务已移除", "工作已移除"],
    "Delete failed: ": ["删除失败：", "刪除失敗："],
    "No output yet…": ["暂无日志…", "目前沒有記錄…"],
    "Files": ["文件数", "檔案數"],
    "Total Size": ["总大小", "總大小"],
    "Downloads": ["下载文件", "下載檔案"],
    "Download entire archive as ZIP": ["将全部归档下载为 ZIP", "將所有封存檔案下載為 ZIP"],
    "Download All (ZIP)": ["下载全部（ZIP）", "下載全部（ZIP）"],
    "Delete All": ["删除全部", "全部刪除"],
    "Delete Entire Archive": ["删除全部归档", "刪除所有封存檔案"],
    "⚠️ This will permanently delete <strong>all downloaded files</strong> from the server. This cannot be undone.<br><br>Are you absolutely sure?": ["⚠️ 此操作将永久删除服务器上的<strong>所有已下载文件</strong>，且无法撤销。<br><br>确定要继续吗？", "⚠️ 此操作將永久刪除伺服器上的<strong>所有已下載檔案</strong>，且無法復原。<br><br>確定要繼續嗎？"],
    "Delete Everything": ["全部删除", "全部刪除"],
    "No files downloaded yet": ["暂无已下载文件", "目前沒有已下載的檔案"],
    "← Back": ["← 返回", "← 返回"],
    "⬇ ZIP this folder": ["⬇ 将此文件夹下载为 ZIP", "⬇ 將此資料夾下載為 ZIP"],
    "Name": ["名称", "名稱"],
    "Type": ["类型", "類型"],
    "Size": ["大小", "大小"],
    "Actions": ["操作", "操作"],
    "Empty folder": ["空文件夹", "空資料夾"],
    "▶ Preview": ["▶ 预览", "▶ 預覽"],
    "Open →": ["打开 →", "開啟 →"],
    "How cookie authentication works:": ["Cookie 身份验证说明：", "Cookie 驗證說明："],
    "New Profile": ["新建配置", "新增設定檔"],
    "No cookie profiles yet": ["暂无 Cookie 配置", "目前沒有 Cookie 設定檔"],
    "Import cookies": ["导入 Cookie", "匯入 Cookie"],
    "Delete this profile?": ["确定删除此配置吗？", "確定要刪除此設定檔嗎？"],
    "Profile deleted": ["配置已删除", "設定檔已刪除"],
    "New Cookie Profile": ["新建 Cookie 配置", "新增 Cookie 設定檔"],
    "Profile Name": ["配置名称", "設定檔名稱"],
    "e.g. My YouTube Account": ["例如：我的 YouTube 账号", "例如：我的 YouTube 帳號"],
    "Domain": ["域名", "網域"],
    "e.g. youtube.com": ["例如：youtube.com", "例如：youtube.com"],
    "Create Profile": ["创建配置", "建立設定檔"],
    "Name and domain required": ["请填写名称和域名", "請填寫名稱和網域"],
    "Profile created": ["配置已创建", "設定檔已建立"],
    "Error: ": ["错误：", "錯誤："],
    "Cookies JSON": ["Cookie JSON", "Cookie JSON"],
    "⚠ Cookies grant access to your accounts. Keep them private.": ["⚠ Cookie 可用于访问你的账号，请妥善保管，切勿泄露。", "⚠ Cookie 可用來存取你的帳號，請妥善保管，切勿外洩。"],
    "Import": ["导入", "匯入"],
    "Invalid JSON": ["JSON 格式无效", "JSON 格式無效"],
    "Download Directory": ["下载目录", "下載目錄"],
    "Where files are saved on the server": ["文件在服务器上的保存位置", "檔案在伺服器上的儲存位置"],
    "Max Concurrent Downloads": ["最大同时下载数", "同時下載數上限"],
    "Parallel jobs running at once": ["同时运行的下载任务数量", "可同時執行的下載工作數量"],
    "Sleep Between Requests (s)": ["请求间隔（秒）", "請求間隔（秒）"],
    "Polite delay between requests": ["请求之间的等待时间，减轻网站负担", "兩次請求之間的等待時間，可減輕網站負擔"],
    "Default Tool": ["默认下载工具", "預設下載工具"],
    "Fallback when auto-detect can't determine the tool": ["无法自动识别时使用的下载工具", "無法自動偵測時使用的下載工具"],
    "System Info": ["系统信息", "系統資訊"],
    "Snare Version": ["Snare 版本", "Snare 版本"],
    "Disk Usage": ["磁盘使用情况", "磁碟使用情況"],
    "Save Settings": ["保存设置", "儲存設定"],
    "Settings saved": ["设置已保存", "設定已儲存"],
    "Save failed: ": ["保存失败：", "儲存失敗："],
    "URL is required": ["请输入链接", "請輸入連結"],
    "Job queued!": ["任务已加入队列！", "工作已加入佇列！"],
    "Online": ["在线", "在線"],
    "Offline": ["离线", "離線"],
    "all": ["全部", "全部"],
    "queued": ["排队中", "排隊中"],
    "running": ["下载中", "下載中"],
    "done": ["已完成", "已完成"],
    "error": ["失败", "失敗"],
    "cancelled": ["已取消", "已取消"],
    "auto": ["自动识别", "自動偵測"],
    "dir": ["文件夹", "資料夾"],
    "video": ["视频", "影片"],
    "audio": ["音频", "音訊"],
    "image": ["图片", "圖片"],
    "file": ["文件", "檔案"],
    "{count} items": ["{count} 项", "{count} 個項目"],
    "{count} cookies": ["{count} 个 Cookie", "{count} 個 Cookie"],
    "Cookie Profiles ({count})": ["Cookie 配置（{count}）", "Cookie 設定檔（{count}）"],
    "Deleted archive ({count} items removed)": ["归档已删除（已移除 {count} 项）", "封存檔案已刪除（已移除 {count} 個項目）"],
    "Delete Folder": ["删除文件夹", "刪除資料夾"],
    "Delete File": ["删除文件", "刪除檔案"],
    "Permanently delete <strong>{name}</strong>{contents}?<br>This cannot be undone.": ["确定永久删除 <strong>{name}</strong>{contents}吗？<br>此操作无法撤销。", "確定要永久刪除 <strong>{name}</strong>{contents} 嗎？<br>此操作無法復原。"],
    " and all its contents": ["及其所有内容", "及其所有內容"],
    "Deleted: {name}": ["已删除：{name}", "已刪除：{name}"],
    "Import Cookies — {name}": ["导入 Cookie — {name}", "匯入 Cookie — {name}"],
    "Imported {count} cookies": ["已导入 {count} 个 Cookie", "已匯入 {count} 個 Cookie"],
    "{used} used / {total} total": ["已用 {used} / 共 {total}", "已用 {used}／共 {total}"],
    "Create a profile for each site. Export cookies using the <code>Cookie-Editor</code> extension (Chrome/Firefox), then import the JSON here. Snare uses these cookies when downloading from that domain.": ["为每个网站创建配置。使用 <code>Cookie-Editor</code> 扩展（Chrome/Firefox）导出 Cookie，再在此处导入 JSON。Snare 从对应域名下载时会使用这些 Cookie。", "為每個網站建立設定檔。使用 <code>Cookie-Editor</code> 擴充功能（Chrome/Firefox）匯出 Cookie，再在此處匯入 JSON。Snare 從相應網域下載時會使用這些 Cookie。"],
    "1. Install <strong>Cookie-Editor</strong> in your browser.<br>2. Log into the website.<br>3. Open Cookie-Editor → <strong>Export</strong> → copy the JSON.<br>4. Paste it below.": ["1. 在浏览器中安装 <strong>Cookie-Editor</strong>。<br>2. 登录目标网站。<br>3. 打开 Cookie-Editor → <strong>Export（导出）</strong> → 复制 JSON。<br>4. 粘贴到下方。", "1. 在瀏覽器中安裝 <strong>Cookie-Editor</strong>。<br>2. 登入目標網站。<br>3. 開啟 Cookie-Editor → <strong>Export（匯出）</strong> → 複製 JSON。<br>4. 貼到下方。"],
    "Invalid path": ["路径无效", "路徑無效"],
    "File not found": ["找不到文件", "找不到檔案"],
    "Not found": ["找不到所请求的资源", "找不到要求的資源"],
    "Not a file or directory": ["此路径不是文件或文件夹", "此路徑不是檔案或資料夾"],
    "Path not found": ["找不到路径", "找不到路徑"],
    "Profile not found": ["找不到 Cookie 配置", "找不到 Cookie 設定檔"],
    "Job not found": ["找不到任务", "找不到工作"],
    "Job cannot be cancelled": ["无法取消此任务", "無法取消此工作"],
    "Invalid request. Check your input and try again.": ["请求无效，请检查输入后重试。", "要求無效，請檢查輸入後再試一次。"],
    "Request failed (HTTP {status}).": ["请求失败（HTTP {status}）。", "要求失敗（HTTP {status}）。"],
    "Could not connect to Snare.": ["无法连接到 Snare。", "無法連線至 Snare。"],
    "Snare returned an invalid response.": ["Snare 返回了无效响应。", "Snare 傳回無效的回應。"],
  };

  function resolveLocale(languages = []) {
    for (const language of languages) {
      const [base, scriptOrRegion] = language.toLowerCase().split('-');
      if (base === 'zh') {
        return ['hant', 'tw', 'hk', 'mo'].includes(scriptOrRegion) ? 'zh-Hant' : 'zh-CN';
      }
      if (base === 'en') return 'en';
    }
    return 'en';
  }

  // Browser preferences belong to the visitor; the server's OS locale may differ.
  const preferences = navigator.languages?.length ? navigator.languages : [navigator.language];
  const languages = [];
  for (const preference of preferences) {
    if (!preference) continue;
    try {
      languages.push(...Intl.getCanonicalLocales(preference.replace(/_/g, '-')));
    } catch (error) {
      if (!(error instanceof RangeError)) throw error;
    }
  }
  const locale = resolveLocale(languages);
  const dateLocale = Intl.DateTimeFormat.supportedLocalesOf(languages)[0] || locale;
  const translationIndex = {'zh-CN': 0, 'zh-Hant': 1}[locale];
  document.documentElement.lang = locale;

  const owns = (object, key) => Object.prototype.hasOwnProperty.call(object, key);

  function t(key, params = {}) {
    const message = translationIndex !== undefined && owns(messages, key)
      ? messages[key][translationIndex] : key;
    return message.replace(/\{(\w+)\}/g, (match, name) => owns(params, name) ? String(params[name]) : match);
  }

  function translateDocument(root = document) {
    root.querySelectorAll('[data-i18n]').forEach(el => { el.textContent = t(el.dataset.i18n); });
    root.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
      el.setAttribute('placeholder', t(el.dataset.i18nPlaceholder));
    });
  }

  window.I18n = {locale, dateLocale, t, translateDocument};
})();
