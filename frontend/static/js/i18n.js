/* Snare UI localization. English source strings are the fallback catalog. */
(() => {
  'use strict';
  const zh = {
  "Dashboard": "概览",
  "Queue": "下载队列",
  "Download Queue": "下载队列",
  "Archive": "文件归档",
  "Cookie Profiles": "Cookie 配置",
  "Settings": "设置",
  "Connecting…": "正在连接…",
  "Disk": "磁盘",
  "New Download": "新建下载",
  "URL": "链接",
  "https://youtube.com/watch?v=… or any supported URL": "https://youtube.com/watch?v=… 或其他支持的链接",
  "Tool": "下载工具",
  "Auto-detect": "自动识别",
  "Cookie Profile": "Cookie 配置",
  "None": "无",
  "Quality (yt-dlp)": "画质（yt-dlp）",
  "Best available": "最佳可用画质",
  "Best video+audio": "最佳视频与音频",
  "Max 1080p": "最高 1080p",
  "Max 720p": "最高 720p",
  "Smallest file": "最小文件",
  "Options": "选项",
  "Audio only (MP3)": "仅音频（MP3）",
  "Download subtitles": "下载字幕",
  "Cancel": "取消",
  "Enqueue": "加入队列",
  "Job Log": "任务日志",
  "Loading…": "正在加载…",
  "Preview": "预览",
  "⬇ Download": "⬇ 下载",
  "Confirm": "确认",
  "Total Jobs": "任务总数",
  "Running": "下载中",
  "Queued": "排队中",
  "Completed": "已完成",
  "Errors": "失败",
  "Disk Free": "可用磁盘空间",
  "Recent Activity": "最近活动",
  "View all →": "查看全部 →",
  "No downloads yet — click New Download to start": "暂无下载，点击“新建下载”开始",
  "Status": "状态",
  "Progress": "进度",
  "Created": "创建时间",
  "No jobs": "暂无任务",
  "View log": "查看日志",
  "Delete": "删除",
  "Job cancelled": "任务已取消",
  "Cancel failed: ": "取消失败：",
  "Job removed": "任务已移除",
  "Delete failed: ": "删除失败：",
  "No output yet…": "暂无日志…",
  "Files": "文件数",
  "Total Size": "总大小",
  "Downloads": "下载文件",
  "Download entire archive as ZIP": "将全部归档下载为 ZIP",
  "Download All (ZIP)": "下载全部（ZIP）",
  "Delete All": "删除全部",
  "Delete Entire Archive": "删除全部归档",
  "⚠️ This will permanently delete <strong>all downloaded files</strong> from the server. This cannot be undone.<br><br>Are you absolutely sure?": "⚠️ 此操作将永久删除服务器上的<strong>所有已下载文件</strong>，且无法撤销。<br><br>确定要继续吗？",
  "Delete Everything": "全部删除",
  "No files downloaded yet": "暂无已下载文件",
  "← Back": "← 返回",
  "⬇ ZIP this folder": "⬇ 将此文件夹下载为 ZIP",
  "Name": "名称",
  "Type": "类型",
  "Size": "大小",
  "Actions": "操作",
  "Empty folder": "空文件夹",
  "▶ Preview": "▶ 预览",
  "Open →": "打开 →",
  "How cookie authentication works:": "Cookie 身份验证说明：",
  "New Profile": "新建配置",
  "No cookie profiles yet": "暂无 Cookie 配置",
  "Import cookies": "导入 Cookie",
  "Delete this profile?": "确定删除此配置吗？",
  "Profile deleted": "配置已删除",
  "New Cookie Profile": "新建 Cookie 配置",
  "Profile Name": "配置名称",
  "e.g. My YouTube Account": "例如：我的 YouTube 账号",
  "Domain": "域名",
  "e.g. youtube.com": "例如：youtube.com",
  "Create Profile": "创建配置",
  "Name and domain required": "请填写名称和域名",
  "Profile created": "配置已创建",
  "Error: ": "错误：",
  "Cookies JSON": "Cookie JSON",
  "⚠ Cookies grant access to your accounts. Keep them private.": "⚠ Cookie 可用于访问你的账号，请妥善保管，切勿泄露。",
  "Import": "导入",
  "Invalid JSON": "JSON 格式无效",
  "Download Directory": "下载目录",
  "Where files are saved on the server": "文件在服务器上的保存位置",
  "Max Concurrent Downloads": "最大同时下载数",
  "Parallel jobs running at once": "同时运行的下载任务数量",
  "Sleep Between Requests (s)": "请求间隔（秒）",
  "Polite delay between requests": "请求之间的等待时间，减轻网站负担",
  "Default Tool": "默认下载工具",
  "Fallback when auto-detect can't determine the tool": "无法自动识别时使用的下载工具",
  "System Info": "系统信息",
  "Snare Version": "Snare 版本",
  "Disk Usage": "磁盘使用情况",
  "Save Settings": "保存设置",
  "Settings saved": "设置已保存",
  "Save failed: ": "保存失败：",
  "URL is required": "请输入链接",
  "Job queued!": "任务已加入队列！",
  "Online": "在线",
  "Offline": "离线",
  "all": "全部",
  "queued": "排队中",
  "running": "下载中",
  "done": "已完成",
  "error": "失败",
  "cancelled": "已取消",
  "auto": "自动识别",
  "dir": "文件夹",
  "video": "视频",
  "audio": "音频",
  "image": "图片",
  "file": "文件",
  "{count} items": "{count} 项",
  "{count} cookies": "{count} 个 Cookie",
  "Cookie Profiles ({count})": "Cookie 配置（{count}）",
  "Deleted archive ({count} items removed)": "归档已删除（已移除 {count} 项）",
  "Delete Folder": "删除文件夹",
  "Delete File": "删除文件",
  "Permanently delete <strong>{name}</strong>{contents}?<br>This cannot be undone.": "确定永久删除 <strong>{name}</strong>{contents}吗？<br>此操作无法撤销。",
  " and all its contents": "及其所有内容",
  "Deleted: {name}": "已删除：{name}",
  "Import Cookies — {name}": "导入 Cookie — {name}",
  "Imported {count} cookies": "已导入 {count} 个 Cookie",
  "{used} used / {total} total": "已用 {used} / 共 {total}",
  "Create a profile for each site. Export cookies using the <code>Cookie-Editor</code> extension (Chrome/Firefox), then import the JSON here. Snare uses these cookies when downloading from that domain.": "为每个网站创建配置。使用 <code>Cookie-Editor</code> 扩展（Chrome/Firefox）导出 Cookie，再在此处导入 JSON。Snare 从对应域名下载时会使用这些 Cookie。",
  "1. Install <strong>Cookie-Editor</strong> in your browser.<br>2. Log into the website.<br>3. Open Cookie-Editor → <strong>Export</strong> → copy the JSON.<br>4. Paste it below.": "1. 在浏览器中安装 <strong>Cookie-Editor</strong>。<br>2. 登录目标网站。<br>3. 打开 Cookie-Editor → <strong>Export（导出）</strong> → 复制 JSON。<br>4. 粘贴到下方。"
};

  function resolveLocale(languages = []) {
    for (const language of languages) {
      const base = String(language).toLowerCase().split(/[-_]/)[0];
      if (base === 'zh') return 'zh-CN';
      if (base === 'en') return 'en';
    }
    return 'en';
  }

  // Browser preferences belong to the visitor; the server's OS locale may differ.
  const locale = resolveLocale(navigator.languages?.length ? navigator.languages : [navigator.language]);
  document.documentElement.lang = locale;

  function t(key, params = {}) {
    const message = (locale === 'zh-CN' && Object.hasOwn(zh, key)) ? zh[key] : key;
    return message.replace(/\{(\w+)\}/g, (match, name) => Object.hasOwn(params, name) ? String(params[name]) : match);
  }

  function translateDocument(root = document) {
    root.querySelectorAll('[data-i18n]').forEach(el => { el.textContent = t(el.dataset.i18n); });
    root.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
      el.setAttribute('placeholder', t(el.dataset.i18nPlaceholder));
    });
  }

  window.I18n = {locale, t, resolveLocale, translateDocument};
})();
