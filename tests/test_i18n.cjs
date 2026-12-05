const {test} = require('node:test');
const assert = require('node:assert/strict');
const {readFileSync} = require('node:fs');
const {join} = require('node:path');
const vm = require('node:vm');

const root = join(__dirname, '..');
const source = readFileSync(join(root, 'frontend/static/js/i18n.js'), 'utf8');

function load(navigator = {}, document = {documentElement: {}}) {
  const window = {};
  vm.runInNewContext(source, {navigator, document, window});
  return {i18n: window.I18n, document};
}

test('negotiates language variants in preference order with English fallback', () => {
  const {resolveLocale} = load().i18n;
  for (const [languages, expected] of [
    [['zh-CN'], 'zh-CN'], [['zh-TW'], 'zh-CN'], [['zh-Hant-HK'], 'zh-CN'],
    [['ZH_cn'], 'zh-CN'], [['en-US', 'zh-CN'], 'en'],
    [['fr-FR', 'zh-CN', 'en'], 'zh-CN'], [['fr', 'en-GB', 'zh'], 'en'],
    [['fr', 'de'], 'en'], [[], 'en'], [['zhuang', 'english'], 'en'],
  ]) assert.equal(resolveLocale(languages), expected);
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
  const app = readFileSync(join(root, 'frontend/static/js/app.js'), 'utf8');
  const html = readFileSync(join(root, 'frontend/templates/index.html'), 'utf8');
  const {t} = load({language: 'zh'}).i18n;
  const keys = [
    ...Array.from(app.matchAll(/\bt\((['"])(.*?)\1/g), m => m[2]),
    ...Array.from(html.matchAll(/data-i18n(?:-placeholder)?="([^"]*)"/g), m => m[1]),
    'Dashboard', 'Download Queue', 'Archive', 'Cookie Profiles', 'Settings',
    'all', 'queued', 'running', 'done', 'error', 'cancelled', 'auto',
    'dir', 'file', 'video', 'audio', 'image', 'Delete Folder', 'Delete File',
  ];
  assert.ok(keys.length > 100);
  for (const key of keys) assert.notEqual(t(key), key, key);
  assert.ok(html.indexOf('/static/js/i18n.js') < html.indexOf('/static/js/app.js'));
});
