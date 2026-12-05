const {test} = require('node:test');
const assert = require('node:assert/strict');
const {readFileSync} = require('node:fs');
const {join} = require('node:path');
const vm = require('node:vm');

const root = join(__dirname, '..');
const source = readFileSync(join(root, 'frontend/static/js/i18n.js'), 'utf8');
const app = readFileSync(join(root, 'frontend/static/js/app.js'), 'utf8');

function load(navigator = {}, document = {documentElement: {}}) {
  const window = {};
  const context = vm.createContext({navigator, document, window, setInterval() {}, clearInterval() {}});
  vm.runInContext('Object.hasOwn = undefined;', context);
  vm.runInContext(source, context);
  return {i18n: window.I18n, document, context};
}

test('negotiates language variants in preference order with English fallback', () => {
  for (const [languages, expected] of [
    [['zh-CN'], 'zh-CN'], [['zh-TW'], 'zh-Hant'], [['zh-Hant-HK'], 'zh-Hant'],
    [['zh-HK'], 'zh-Hant'], [['zh-MO'], 'zh-Hant'], [['zh-Hans-TW'], 'zh-CN'],
    [['zh-Hant-CN'], 'zh-Hant'], [['zh-SG'], 'zh-CN'], [['zh'], 'zh-CN'],
    [['ZH_cn'], 'zh-CN'], [['en-US', 'zh-CN'], 'en'],
    [['fr-FR', 'zh-CN', 'en'], 'zh-CN'], [['fr', 'en-GB', 'zh'], 'en'],
    [['fr', 'de'], 'en'], [[], 'en'], [['zhuang', 'english'], 'en'],
    [['bad tag', 'zh-TW'], 'zh-Hant'],
  ]) {
    const {i18n, document} = load({languages});
    assert.equal(i18n.locale, expected, languages.join(', '));
    assert.equal(document.documentElement.lang, expected);
  }
});

test('uses navigator.language when the preferred language list is absent or empty', () => {
  for (const navigator of [{language: 'zh-CN'}, {languages: [], language: 'zh-CN'}]) {
    const {i18n, document} = load(navigator);
    assert.equal(i18n.locale, 'zh-CN');
    assert.equal(document.documentElement.lang, 'zh-CN');
  }
});

test('translates messages and interpolates values once without changing user content', () => {
  const {t} = load({languages: ['zh-CN']}).i18n;
  assert.equal(t('Dashboard'), '概览');
  assert.equal(t('running'), '下载中');
  assert.equal(t('Imported {count} cookies', {count: 0}), '已导入 0 个 Cookie');
  assert.equal(t('Deleted: {name}', {name: 'English {count}.mp4'}), '已删除：English {count}.mp4');
  assert.equal(t('Unknown future message {value}', {value: 3}), 'Unknown future message 3');
  assert.equal(t('Deleted: {name}'), '已删除：{name}');
  assert.equal(t('toString'), 'toString');
});

test('English preserves original messages and interpolates counts', () => {
  for (const languages of [['en-GB'], ['fr-FR']]) {
    const {i18n, document} = load({languages});
    assert.equal(document.documentElement.lang, 'en');
    assert.equal(i18n.t('Dashboard'), 'Dashboard');
    assert.equal(i18n.t('{count} items', {count: 5}), '5 items');
  }
});

test('translates only marked static text and placeholders', () => {
  const text = {dataset: {i18n: 'New Download'}};
  const field = {dataset: {i18nPlaceholder: 'e.g. youtube.com'}, setAttribute(k, v) {this[k] = v;}};
  const document = {documentElement: {}, querySelectorAll(selector) {
    return selector === '[data-i18n]' ? [text] : [field];
  }};
  load({language: 'zh'}, document).i18n.translateDocument();
  assert.equal(text.textContent, '新建下载');
  assert.equal(field.placeholder, '例如：youtube.com');
});

test('all literal frontend translation keys have Chinese translations', () => {
  const html = readFileSync(join(root, 'frontend/templates/index.html'), 'utf8');
  const keys = [
    ...Array.from(app.matchAll(/\bt\((['"])(.*?)\1/g), m => m[2]),
    ...Array.from(html.matchAll(/data-i18n(?:-placeholder)?="([^"]*)"/g), m => m[1]),
    'Dashboard', 'Download Queue', 'Archive', 'Cookie Profiles', 'Settings',
    'all', 'queued', 'running', 'done', 'error', 'cancelled', 'auto',
    'dir', 'file', 'video', 'audio', 'image', 'Delete Folder', 'Delete File',
  ];
  assert.ok(keys.length > 100);
  for (const language of ['zh-CN', 'zh-TW']) {
    const {t} = load({language}).i18n;
    for (const key of keys) assert.notEqual(t(key), key, `${language}: ${key}`);
  }
  assert.ok(html.indexOf('/static/js/i18n.js') < html.indexOf('/static/js/app.js'));
});

function loadApp(language) {
  const node = {addEventListener() {}, style: {}};
  const {i18n, context} = load({language}, {
    documentElement: {},
    querySelectorAll: () => [],
    getElementById: () => node,
  });
  Object.assign(context, {I18n: i18n, fetch: async () => ({ok: true, json: async () => []})});
  vm.runInContext(app, context);
  return context;
}

test('job timestamps preserve British and Taiwanese regional formats', () => {
  const iso = '2026-12-05T16:30:00';
  const date = new Date(iso);
  for (const language of ['en-GB', 'zh-TW']) {
    const {fmt_date} = loadApp(language);
    assert.equal(fmt_date(iso), `${date.toLocaleDateString(language)} ${date.toLocaleTimeString(language, {hour: '2-digit', minute: '2-digit'})}`);
  }
});

test('API errors use localized messages for known details and safe fallbacks', async () => {
  for (const [language, cancelled, missing, unavailable] of [
    ['zh-CN', '无法取消此任务', '找不到 Cookie 配置', '无法连接到 Snare。'],
    ['zh-TW', '無法取消此工作', '找不到 Cookie 設定檔', '無法連線至 Snare。'],
    ['en-GB', 'Job cannot be cancelled', 'Profile not found', 'Could not connect to Snare.'],
  ]) {
    const context = loadApp(language);
    const checks = [
      [400, {detail: 'Job cannot be cancelled'}, cancelled],
      [404, {detail: 'Profile not found'}, missing],
      [422, {detail: [{msg: 'Field required'}]}, context.I18n.t('Invalid request. Check your input and try again.')],
      [500, {detail: 'Traceback'}, context.I18n.t('Request failed (HTTP {status}).', {status: 500})],
      [502, undefined, context.I18n.t('Request failed (HTTP {status}).', {status: 502})],
    ];
    for (const [status, data, expected] of checks) {
      context.fetch = async () => ({ok: false, status, async json() {
        if (!data) throw new SyntaxError('Invalid JSON');
        return data;
      }});
      await assert.rejects(context.request('/jobs/1/cancel', 'DELETE'), {message: expected});
    }
    context.fetch = async () => { throw new Error('Failed to fetch'); };
    await assert.rejects(context.request('/jobs', 'GET'), {message: unavailable});
  }
});
