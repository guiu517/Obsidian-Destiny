/*
版心 · 中文排版 — 由 esbuild 从 src/ 打包生成，请勿直接修改。
源码：src/*.ts，构建：npm run build
*/
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// src/main.ts
var main_exports = {};
__export(main_exports, {
  default: () => DocStylePlugin,
  elementAtLine: () => elementAtLine
});
module.exports = __toCommonJS(main_exports);
var import_obsidian7 = require("obsidian");

// src/constants.ts
var AUTHOR = {
  name: "Simon \u8001\u9648",
  wechat: "\u6570\u5B57\u5316\u6D41\u7A0B\u518D\u9020",
  xiaohongshu: "\u6570\u5B57\u5316\u6D41\u7A0B\u518D\u9020"
};
var FONT_PREFIX = "DocStyleFont";
var INDENT_CLASS = "doc-style-indent";
var NUM_CLASS = "doc-style-num";
var PREVIEW_CLASS = "doc-style-preview";
var FORCE_LIGHT = "doc-style-force-light";
var FORCE_DARK = "doc-style-force-dark";
var VIEW_TYPE = "banxin-view";
var ALL_PROPS = [
  "fontFamilyCJK",
  "fontFamilyLatin",
  "fontSize",
  "fontWeight",
  "fontStyle",
  "color",
  "textAlign",
  "lineHeight",
  "lineHeightPt",
  "spaceBefore",
  "spaceAfter",
  "firstLineIndent",
  "letterSpacing",
  "linkColor",
  "boldColor"
];
var HEADING_FIELDS = [
  "fontFamilyCJK",
  "fontFamilyLatin",
  "fontSize",
  "fontWeight",
  "fontStyle",
  "color",
  "textAlign",
  "lineHeight",
  "spaceBefore",
  "spaceAfter",
  "firstLineIndent",
  "letterSpacing"
];
var TEXT_INHERIT = ["fontFamilyCJK", "fontFamilyLatin", "color", "lineHeight", "lineHeightPt", "letterSpacing"];
function heading(level) {
  return {
    key: "h" + level,
    name: `\u6807\u9898 ${level}`,
    group: "\u6807\u9898",
    level,
    fields: HEADING_FIELDS,
    inheritsFrom: ["global"],
    // 标题的行距不从全局继承：正文行距通常远大于标题适合的行距
    inheritGlobal: ["fontFamilyCJK", "fontFamilyLatin", "color", "letterSpacing"]
  };
}
var ELEMENTS = [
  {
    key: "global",
    name: "\u5168\u5C40",
    group: "\u5168\u5C40",
    fields: ["fontFamilyCJK", "fontFamilyLatin", "color", "lineHeight", "letterSpacing"],
    inheritsFrom: [],
    inheritGlobal: [],
    desc: "\u8FD9\u91CC\u7684\u8BBE\u7F6E\u4F1A\u88AB\u6240\u6709\u5143\u7D20\u7EE7\u627F\uFF1B\u67D0\u4E2A\u5143\u7D20\u5355\u72EC\u8BBE\u7F6E\u540E\uFF0C\u4EE5\u5143\u7D20\u81EA\u5DF1\u7684\u4E3A\u51C6\u3002"
  },
  {
    key: "title",
    name: "\u6587\u7AE0\u6807\u9898",
    group: "\u6807\u9898",
    fields: HEADING_FIELDS,
    // 开启「跟随标题 1」时，继承链在 resolve.ts 里动态插入 h1
    inheritsFrom: ["global"],
    inheritGlobal: ["fontFamilyCJK", "fontFamilyLatin", "color", "letterSpacing"],
    desc: "\u7B14\u8BB0\u9876\u90E8\u663E\u793A\u7684\u6587\u4EF6\u540D\uFF08Obsidian \u8BBE\u7F6E\u300C\u5916\u89C2 \u2192 \u663E\u793A\u6587\u4EF6\u540D\u6807\u9898\u300D\uFF09\u3002\u53EF\u4EE5\u548C\u300C\u6807\u9898 1\u300D\u5206\u5F00\u8BBE\u7F6E\u3002"
  },
  heading(1),
  heading(2),
  heading(3),
  heading(4),
  heading(5),
  heading(6),
  {
    key: "p",
    name: "\u6B63\u6587\u6BB5\u843D",
    group: "\u6B63\u6587",
    fields: [
      "fontFamilyCJK",
      "fontFamilyLatin",
      "fontSize",
      "fontWeight",
      "fontStyle",
      "color",
      "textAlign",
      "lineHeight",
      "spaceBefore",
      "spaceAfter",
      "firstLineIndent",
      "letterSpacing"
    ],
    inheritsFrom: ["global"],
    inheritGlobal: TEXT_INHERIT
  },
  {
    key: "list",
    name: "\u5217\u8868",
    group: "\u6B63\u6587",
    fields: ["fontFamilyCJK", "fontFamilyLatin", "fontSize", "color", "lineHeight", "letterSpacing"],
    // 列表默认跟随正文段落（v0.1 中列表就是按正文处理的，升级后外观不变）
    inheritsFrom: ["p", "global"],
    inheritGlobal: TEXT_INHERIT
  },
  {
    key: "blockquote",
    name: "\u5F15\u7528\u5757",
    group: "\u6B63\u6587",
    fields: [
      "fontFamilyCJK",
      "fontFamilyLatin",
      "fontSize",
      "fontWeight",
      "fontStyle",
      "color",
      "textAlign",
      "lineHeight",
      "spaceBefore",
      "spaceAfter",
      "firstLineIndent",
      "letterSpacing"
    ],
    inheritsFrom: ["global"],
    inheritGlobal: TEXT_INHERIT
  },
  {
    key: "table",
    name: "\u8868\u683C",
    group: "\u6B63\u6587",
    fields: ["fontFamilyCJK", "fontFamilyLatin", "fontSize", "fontWeight", "color", "textAlign", "lineHeight", "letterSpacing"],
    inheritsFrom: ["global"],
    inheritGlobal: TEXT_INHERIT
  },
  {
    key: "callout",
    name: "\u6807\u6CE8\u6846",
    group: "\u5176\u4ED6",
    fields: ["fontFamilyCJK", "fontFamilyLatin", "fontSize", "color", "lineHeight"],
    inheritsFrom: ["global"],
    inheritGlobal: TEXT_INHERIT,
    desc: "Obsidian \u7684 Callout\uFF08> [!note] \u8FD9\u7C7B\u5F69\u8272\u63D0\u793A\u6846\uFF09\u3002"
  },
  {
    key: "code",
    name: "\u4EE3\u7801",
    group: "\u5176\u4ED6",
    fields: ["fontFamilyLatin", "fontFamilyCJK", "fontSize"],
    inheritsFrom: [],
    inheritGlobal: [],
    desc: "\u4EE3\u7801\u5757\u4E0E\u884C\u5185\u4EE3\u7801\u3002\u5B57\u53F7\u53EA\u4F5C\u7528\u4E8E\u4EE3\u7801\u5757\u3002"
  },
  {
    key: "inline",
    name: "\u52A0\u7C97\u4E0E\u94FE\u63A5",
    group: "\u5176\u4ED6",
    fields: ["boldColor", "linkColor"],
    inheritsFrom: [],
    inheritGlobal: []
  }
];
var ELEMENT_KEYS = ELEMENTS.map((e) => e.key);
var STYLE_ELEMENT_KEYS = ELEMENT_KEYS.filter((k) => k !== "global");
var HEADING_KEYS = ["h1", "h2", "h3", "h4", "h5", "h6"];
function getElement(key) {
  const def = ELEMENTS.find((e) => e.key === key);
  if (!def) throw new Error("unknown element " + key);
  return def;
}
function elementName(key) {
  return ELEMENTS.find((e) => e.key === key)?.name ?? key;
}
function isHeading(key) {
  return key.length === 2 && key[0] === "h";
}
function isHeadingLike(key) {
  return key === "title" || isHeading(key);
}
var SRC = ".markdown-source-view.mod-cm6";
var NOT_EMPTY = ":not(:has(> br:only-child))";
function selectorsFor(key) {
  const empty = { read: [], readInner: [], edit: [], editInner: [], editSpacing: [], print: [], printInner: [] };
  if (key === "title") {
    return { read: [".inline-title"], readInner: [], edit: [], editInner: [], editSpacing: [], print: [".inline-title"], printInner: [] };
  }
  if (isHeading(key)) {
    const n = key[1];
    return {
      read: [`.markdown-rendered h${n}`],
      readInner: [],
      edit: [`${SRC} .cm-line.HyperMD-header-${n}`],
      // 行内的 .cm-header span 只继承，不再自己设字号——这是 v0.1 编辑视图标题字号叠乘的根源
      editInner: [`${SRC} .cm-line.HyperMD-header-${n} .cm-header`],
      editSpacing: [`${SRC} .cm-line.HyperMD-header-${n}`],
      print: [`h${n}`],
      printInner: []
    };
  }
  switch (key) {
    case "p":
      return {
        read: [".markdown-rendered p:not(li p):not(blockquote p):not(.callout p):not(td p):not(th p)"],
        readInner: [],
        edit: [`${SRC} .cm-line:not([class*="HyperMD-"])`],
        editInner: [],
        editSpacing: [`${SRC} .cm-line:not([class*="HyperMD-"])${NOT_EMPTY}`],
        print: ["p:not(li p):not(blockquote p):not(.callout p)"],
        printInner: []
      };
    case "list":
      return {
        read: [".markdown-rendered li"],
        readInner: [".markdown-rendered li li", ".markdown-rendered li p"],
        edit: [`${SRC} .cm-line.HyperMD-list-line`],
        editInner: [],
        editSpacing: [],
        print: ["li"],
        printInner: ["li li", "li p"]
      };
    case "blockquote":
      return {
        read: [".markdown-rendered blockquote"],
        readInner: [".markdown-rendered blockquote p"],
        edit: [`${SRC} .cm-line.HyperMD-quote`],
        editInner: [],
        editSpacing: [],
        print: ["blockquote"],
        printInner: ["blockquote p"]
      };
    case "table":
      return {
        read: [".markdown-rendered table"],
        readInner: [".markdown-rendered table th", ".markdown-rendered table td"],
        edit: [`${SRC} .cm-table-widget table`],
        editInner: [`${SRC} .cm-table-widget table th`, `${SRC} .cm-table-widget table td`],
        editSpacing: [],
        print: ["table"],
        printInner: ["table th", "table td"]
      };
    case "callout":
      return {
        read: [".markdown-rendered .callout"],
        readInner: [".markdown-rendered .callout p", ".markdown-rendered .callout li"],
        edit: [`${SRC} .cm-callout .callout`],
        editInner: [`${SRC} .cm-callout .callout p`, `${SRC} .cm-callout .callout li`],
        editSpacing: [],
        print: [".callout"],
        printInner: [".callout p", ".callout li"]
      };
    case "code":
      return {
        read: [".markdown-rendered pre", ".markdown-rendered code"],
        readInner: [".markdown-rendered pre code"],
        edit: [`${SRC} .HyperMD-codeblock`, `${SRC} .cm-inline-code`],
        editInner: [],
        editSpacing: [],
        print: ["pre", "code"],
        printInner: ["pre code"]
      };
    default:
      return empty;
  }
}
var CN_SIZES = [
  ["\u521D\u53F7", 42],
  ["\u5C0F\u521D", 36],
  ["\u4E00\u53F7", 26],
  ["\u5C0F\u4E00", 24],
  ["\u4E8C\u53F7", 22],
  ["\u5C0F\u4E8C", 18],
  ["\u4E09\u53F7", 16],
  ["\u5C0F\u4E09", 15],
  ["\u56DB\u53F7", 14],
  ["\u5C0F\u56DB", 12],
  ["\u4E94\u53F7", 10.5],
  ["\u5C0F\u4E94", 9],
  ["\u516D\u53F7", 7.5]
];
function cnSizeName(pt) {
  const hit = CN_SIZES.find(([, v]) => v === pt);
  return hit ? hit[0] : null;
}
var PALETTE = [
  {
    name: "\u6B63\u6587\u8272",
    role: "text",
    tones: [
      { name: "\u4E4C\u91D1", hex: "#121212" },
      { name: "\u7384\u8272", hex: "#28272C" },
      { name: "\u9EDB\u84DD", hex: "#425065" },
      { name: "\u58A8\u9EEA", hex: "#585248" },
      { name: "\u6912\u8910", hex: "#72453A" },
      { name: "\u77F3\u9752", hex: "#1F4E79" }
    ]
  },
  {
    name: "\u6807\u9898\u8272",
    role: "heading",
    tones: [
      { name: "\u80ED\u8102", hex: "#952E3A" },
      { name: "\u7EDB\u7D2B", hex: "#8C4356" },
      { name: "\u77F3\u7EFF", hex: "#478868" },
      { name: "\u5B9D\u84DD", hex: "#4B5CC4" },
      { name: "\u6A80\u8910", hex: "#945635" },
      { name: "\u9B4F\u7D2B", hex: "#7E1671" }
    ]
  },
  {
    name: "\u5F3A\u8C03\u8272",
    role: "accent",
    tones: [
      { name: "\u6731\u7802", hex: "#FF461F" },
      { name: "\u6800\u5B50\u9EC4", hex: "#E6B86C" },
      { name: "\u8089\u7EA2", hex: "#C17886" },
      { name: "\u96EA\u9752", hex: "#B0A4E3" },
      { name: "\u827E\u7EFF", hex: "#B4C4A8" },
      { name: "\u73E0\u5B50\u8910", hex: "#BEA89D" }
    ]
  },
  {
    name: "\u6D45\u8272\uFF08\u9002\u5408\u6DF1\u8272\u80CC\u666F\uFF09",
    role: "light",
    tones: [
      { name: "\u6708\u767D", hex: "#D6ECF0" },
      { name: "\u7F03\u8272", hex: "#F0E6C2" },
      { name: "\u4E73\u767D", hex: "#F9F4DC" },
      { name: "\u971C\u8272", hex: "#F4F7F9" },
      { name: "\u67F3\u7EFF", hex: "#AFDD22" },
      { name: "\u660E\u9EC4", hex: "#FFD33D" }
    ]
  }
];
var THEME_COLORS = [
  { name: "\u4E3B\u9898\u6B63\u6587\u8272", value: "var(--text-normal)" },
  { name: "\u4E3B\u9898\u6B21\u8981\u8272", value: "var(--text-muted)" },
  { name: "\u4E3B\u9898\u5F3A\u8C03\u8272", value: "var(--text-accent)" }
];
var CJK_FONT_SUGGESTIONS = [
  "\u601D\u6E90\u5B8B\u4F53",
  "\u601D\u6E90\u9ED1\u4F53",
  "\u971E\u9E5C\u6587\u6977",
  "\u971E\u9E5C\u65B0\u6670\u9ED1",
  "\u66F4\u7EB1\u9ED1\u4F53 SC",
  "\u5FAE\u8F6F\u96C5\u9ED1",
  "\u5B8B\u4F53",
  "\u9ED1\u4F53",
  "\u4EFF\u5B8B",
  "\u6977\u4F53",
  "\u7B49\u7EBF",
  "\u65B9\u6B63\u5C0F\u6807\u5B8B\u7B80\u4F53",
  "\u4EFF\u5B8B_GB2312",
  "\u6977\u4F53_GB2312",
  "\u534E\u6587\u4E2D\u5B8B",
  "\u534E\u6587\u4EFF\u5B8B",
  "\u82F9\u65B9-\u7B80",
  "\u5B8B\u4F53-\u7B80"
];
var FONT_ALIASES = [
  { cn: "\u5B8B\u4F53", en: ["SimSun"] },
  { cn: "\u65B0\u5B8B\u4F53", en: ["NSimSun"] },
  { cn: "\u9ED1\u4F53", en: ["SimHei"] },
  { cn: "\u4EFF\u5B8B", en: ["FangSong", "FangSong_GB2312"] },
  { cn: "\u4EFF\u5B8B_GB2312", en: ["FangSong_GB2312", "\u4EFF\u5B8B", "FangSong"] },
  { cn: "\u6977\u4F53", en: ["KaiTi", "KaiTi_GB2312"] },
  { cn: "\u6977\u4F53_GB2312", en: ["KaiTi_GB2312", "\u6977\u4F53", "KaiTi"] },
  { cn: "\u5FAE\u8F6F\u96C5\u9ED1", en: ["Microsoft YaHei", "Microsoft YaHei UI"] },
  { cn: "\u5FAE\u8F6F\u96C5\u9ED1 UI", en: ["Microsoft YaHei UI"] },
  { cn: "\u5FAE\u8F6F\u6B63\u9ED1\u4F53", en: ["Microsoft JhengHei"] },
  { cn: "\u7B49\u7EBF", en: ["DengXian"] },
  { cn: "\u96B6\u4E66", en: ["LiSu"] },
  { cn: "\u5E7C\u5706", en: ["YouYuan"] },
  { cn: "\u65B9\u6B63\u5C0F\u6807\u5B8B\u7B80\u4F53", en: ["FZXiaoBiaoSong-B05S", "\u65B9\u6B63\u5C0F\u6807\u5B8B_GBK", "FZXiaoBiaoSong-B05"] },
  { cn: "\u65B9\u6B63\u4EFF\u5B8B_GBK", en: ["FZFangSong-Z02"] },
  { cn: "\u65B9\u6B63\u6977\u4F53_GBK", en: ["FZKai-Z03"] },
  { cn: "\u65B9\u6B63\u9ED1\u4F53_GBK", en: ["FZHei-B01"] },
  { cn: "\u65B9\u6B63\u4E66\u5B8B_GBK", en: ["FZShuSong-Z01"] },
  { cn: "\u534E\u6587\u4EFF\u5B8B", en: ["STFangsong"] },
  { cn: "\u534E\u6587\u6977\u4F53", en: ["STKaiti"] },
  { cn: "\u534E\u6587\u5B8B\u4F53", en: ["STSong"] },
  { cn: "\u534E\u6587\u4E2D\u5B8B", en: ["STZhongsong"] },
  { cn: "\u534E\u6587\u7EC6\u9ED1", en: ["STXihei"] },
  { cn: "\u534E\u6587\u9ED1\u4F53", en: ["STHeiti"] },
  { cn: "\u82F9\u65B9-\u7B80", en: ["PingFang SC"] },
  { cn: "\u82F9\u65B9-\u7E41", en: ["PingFang TC"] },
  { cn: "\u51AC\u9752\u9ED1\u4F53\u7B80\u4F53\u4E2D\u6587", en: ["Hiragino Sans GB"] },
  { cn: "\u5B8B\u4F53-\u7B80", en: ["Songti SC"] },
  { cn: "\u9ED1\u4F53-\u7B80", en: ["Heiti SC"] },
  { cn: "\u6977\u4F53-\u7B80", en: ["Kaiti SC"] },
  { cn: "\u601D\u6E90\u9ED1\u4F53", en: ["Source Han Sans SC", "Source Han Sans CN", "Noto Sans CJK SC", "Noto Sans SC"] },
  { cn: "\u601D\u6E90\u5B8B\u4F53", en: ["Source Han Serif SC", "Source Han Serif CN", "Noto Serif CJK SC", "Noto Serif SC"] },
  { cn: "\u971E\u9E5C\u6587\u6977", en: ["LXGW WenKai", "LXGW WenKai Lite", "LXGW WenKai Screen"] },
  { cn: "\u971E\u9E5C\u65B0\u6670\u9ED1", en: ["LXGW Neo XiHei"] },
  { cn: "\u66F4\u7EB1\u9ED1\u4F53 SC", en: ["Sarasa Gothic SC", "Sarasa UI SC"] },
  { cn: "\u6587\u6CC9\u9A7F\u5FAE\u7C73\u9ED1", en: ["WenQuanYi Micro Hei"] },
  { cn: "\u6587\u6CC9\u9A7F\u6B63\u9ED1", en: ["WenQuanYi Zen Hei"] }
];
var FONT_FALLBACKS = {
  "\u65B9\u6B63\u5C0F\u6807\u5B8B\u7B80\u4F53": ["\u534E\u6587\u4E2D\u5B8B", "\u601D\u6E90\u5B8B\u4F53", "\u5B8B\u4F53"],
  "\u4EFF\u5B8B_GB2312": ["\u4EFF\u5B8B", "\u534E\u6587\u4EFF\u5B8B", "\u601D\u6E90\u5B8B\u4F53"],
  "\u6977\u4F53_GB2312": ["\u6977\u4F53", "\u534E\u6587\u6977\u4F53", "\u971E\u9E5C\u6587\u6977"],
  "\u4EFF\u5B8B": ["\u534E\u6587\u4EFF\u5B8B", "\u4EFF\u5B8B_GB2312", "\u601D\u6E90\u5B8B\u4F53"],
  "\u6977\u4F53": ["\u534E\u6587\u6977\u4F53", "\u6977\u4F53_GB2312", "\u971E\u9E5C\u6587\u6977"],
  "\u9ED1\u4F53": ["\u601D\u6E90\u9ED1\u4F53", "\u5FAE\u8F6F\u96C5\u9ED1", "\u82F9\u65B9-\u7B80"],
  "\u5B8B\u4F53": ["\u601D\u6E90\u5B8B\u4F53", "\u5B8B\u4F53-\u7B80", "\u534E\u6587\u5B8B\u4F53"],
  "\u971E\u9E5C\u6587\u6977": ["\u6977\u4F53", "\u601D\u6E90\u5B8B\u4F53"],
  "\u601D\u6E90\u5B8B\u4F53": ["\u5B8B\u4F53", "\u5B8B\u4F53-\u7B80"],
  "\u601D\u6E90\u9ED1\u4F53": ["\u5FAE\u8F6F\u96C5\u9ED1", "\u82F9\u65B9-\u7B80", "\u9ED1\u4F53"]
};
var ALIAS_LOWER = /* @__PURE__ */ new Map();
for (const { cn, en } of FONT_ALIASES) for (const e of en) if (!ALIAS_LOWER.has(e.toLowerCase())) ALIAS_LOWER.set(e.toLowerCase(), cn);
function displayFontName(name) {
  return ALIAS_LOWER.get(name.toLowerCase()) ?? name;
}
function fontNameVariants(name) {
  const out = [name];
  const hit = FONT_ALIASES.find((a) => a.cn === name);
  if (hit) out.push(...hit.en);
  const cn = ALIAS_LOWER.get(name.toLowerCase());
  if (cn && !out.includes(cn)) {
    out.push(cn);
    const h2 = FONT_ALIASES.find((a) => a.cn === cn);
    if (h2) {
      for (const e of h2.en) if (!out.includes(e)) out.push(e);
    }
  }
  return out;
}
function looksCJKFont(name) {
  if (/[一-龥]/.test(name)) return true;
  return /(CJK|Source Han|Noto (Sans|Serif) (SC|TC|JP|CJK)|Hei|Song|Kai|Ming|YaHei|PingFang|Hiragino|SimSun|SimHei|FangSong|KaiTi|DengXian|WenQuanYi|LXGW|Sarasa|FZ)/i.test(name);
}

// src/resolve.ts
function ownProps(set, key, mode) {
  const e = set.elements[key];
  if (mode === "dark" && e.separate) return e.dark;
  return e.light;
}
function has(p, k) {
  const v = p[k];
  return v !== void 0 && v !== null && v !== "";
}
function hasLineHeight(p) {
  return has(p, "lineHeight") || has(p, "lineHeightPt");
}
function chain(set, key) {
  const base = getElement(key).inheritsFrom;
  if (key === "title" && set.options.h1InlineTitle) return ["h1", ...base];
  return base;
}
function canInherit(key, from, prop) {
  if (from === "global") return getElement(key).inheritGlobal.includes(prop);
  return true;
}
function resolveProps(set, key, mode) {
  const out = { ...ownProps(set, key, mode) };
  const layers = chain(set, key);
  const lhOwned = hasLineHeight(out);
  let lhDone = lhOwned;
  for (const from of layers) {
    const p = ownProps(set, from, mode);
    for (const k of Object.keys(p)) {
      if (k === "lineHeight" || k === "lineHeightPt") continue;
      if (has(out, k) || !canInherit(key, from, k)) continue;
      out[k] = p[k];
    }
    if (!lhDone && hasLineHeight(p) && canInherit(key, from, "lineHeight")) {
      if (has(p, "lineHeightPt")) out.lineHeightPt = p.lineHeightPt;
      else out.lineHeight = p.lineHeight;
      lhDone = true;
    }
  }
  return out;
}
function sourceOf(set, key, mode, prop) {
  const isLh = prop === "lineHeight" || prop === "lineHeightPt";
  const test = (p) => isLh ? hasLineHeight(p) : has(p, prop);
  if (test(ownProps(set, key, mode))) return { kind: "self" };
  for (const from of chain(set, key)) {
    if (!canInherit(key, from, isLh ? "lineHeight" : prop)) continue;
    if (test(ownProps(set, from, mode))) return { kind: "element", from };
  }
  return { kind: "theme" };
}

// src/units.ts
var BASE_PT = 12;
function round(n, digits = 2) {
  const p = Math.pow(10, digits);
  return Math.round(n * p) / p;
}
function fontSizeCss(pt) {
  return `calc(var(--font-text-size) * ${round(pt / BASE_PT, 4)})`;
}
function fixedLineHeightCss(pt) {
  return `calc(var(--font-text-size) * ${round(pt / BASE_PT, 4)})`;
}
function spacingCss(lines, lh) {
  if (lines === 0) return "0";
  if (lh.fixedPt !== void 0) return `calc(var(--font-text-size) * ${round(lines * lh.fixedPt / BASE_PT, 4)})`;
  const m = lh.multiple ?? 1.5;
  return `${round(lines * m, 4)}em`;
}
function pxToPt(px, basePx) {
  if (!basePx) basePx = 16;
  return round(px / basePx * BASE_PT, 1);
}
function lineHeightFromPx(lineHeightPx, fontSizePx) {
  if (!fontSizePx) return 1.5;
  return round(lineHeightPx / fontSizePx, 2);
}
function spacingLinesFromPx(marginPx, lineHeightPx) {
  if (!lineHeightPx) return 0;
  return round(marginPx / lineHeightPx, 2);
}
function emFromPx(px, fontSizePx, digits = 2) {
  if (!fontSizePx) return 0;
  return round(px / fontSizePx, digits);
}
function weightFromComputed(w) {
  const n = Number(w);
  if (Number.isFinite(n)) return n >= 600 ? "700" : "400";
  return w === "bold" || w === "bolder" ? "700" : "400";
}
function rgbToHex(s) {
  const m = s.match(/rgba?\(\s*([\d.]+)[,\s]+([\d.]+)[,\s]+([\d.]+)/i);
  if (!m) return null;
  const h = (v) => Math.max(0, Math.min(255, Math.round(parseFloat(v)))).toString(16).padStart(2, "0");
  return ("#" + h(m[1]) + h(m[2]) + h(m[3])).toUpperCase();
}
function toRgb(c) {
  const s = c.trim();
  const hex = s.match(/^#([0-9a-f]{3}|[0-9a-f]{6})$/i);
  if (hex) {
    let h = hex[1];
    if (h.length === 3) h = h[0] + h[0] + h[1] + h[1] + h[2] + h[2];
    return [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16)];
  }
  const m = s.match(/rgba?\(\s*([\d.]+)[,\s]+([\d.]+)[,\s]+([\d.]+)/i);
  if (m) return [Math.round(+m[1]), Math.round(+m[2]), Math.round(+m[3])];
  return null;
}
function luminance([r, g, b]) {
  const f = (v) => {
    const s = v / 255;
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  };
  return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b);
}
function contrastRatio(a, b) {
  const x = toRgb(a);
  const y = toRgb(b);
  if (!x || !y) return null;
  const l1 = luminance(x);
  const l2 = luminance(y);
  return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
}

// src/css/fontface.ts
var LATIN_BASE = ["U+0000-024F", "U+1E00-1EFF", "U+20A0-20CF", "U+2100-214F", "U+2190-21FF"];
var GENERAL_PUNCT_ALL = ["U+2000-206F"];
var GENERAL_PUNCT_LATIN = ["U+2000-2013", "U+2016-2017", "U+201A-201B", "U+201E-2025", "U+2027-206F"];
var CJK_PUNCT = ["U+2014-2015", "U+2018-2019", "U+201C-201D", "U+2026"];
var CJK_BASE = [
  "U+2E80-2EFF",
  "U+3000-303F",
  "U+3040-30FF",
  "U+3100-312F",
  "U+31C0-31EF",
  "U+3200-32FF",
  "U+3300-33FF",
  "U+3400-4DBF",
  "U+4E00-9FFF",
  "U+F900-FAFF",
  "U+FE30-FE4F",
  "U+FF00-FFEF",
  "U+20000-2A6DF"
];
function latinRange(cjkPunct) {
  return [...LATIN_BASE, ...cjkPunct ? GENERAL_PUNCT_LATIN : GENERAL_PUNCT_ALL].join(", ");
}
function cjkRange(cjkPunct) {
  return [...CJK_BASE, ...cjkPunct ? CJK_PUNCT : []].join(", ");
}
function uniq(a) {
  return Array.from(new Set(a.filter(Boolean)));
}
function regularNames(name, faces) {
  return uniq([...faces?.regular ?? [], ...fontNameVariants(name)]);
}
function boldNames(name, faces) {
  const guesses = [];
  for (const v of fontNameVariants(name)) {
    if (/[一-龥]/.test(v)) continue;
    guesses.push(`${v} Bold`, `${v.replace(/\s+/g, "")}-Bold`);
  }
  return uniq([...faces?.bold ?? [], ...guesses]);
}
function src(names) {
  return names.map((n) => `local("${n}")`).join(", ");
}
function fontFaceRules(input) {
  const out = [];
  const { family, latin, cjk, cjkPunct, faces } = input;
  const emit = (name, range) => {
    const reg = regularNames(name, faces[name]);
    const bold = boldNames(name, faces[name]);
    out.push(`@font-face { font-family: "${family}"; font-weight: 400; src: ${src(reg)}; unicode-range: ${range}; }`);
    if (bold.length) out.push(`@font-face { font-family: "${family}"; font-weight: 700; src: ${src(bold)}; unicode-range: ${range}; }`);
  };
  if (latin) emit(latin, latinRange(cjkPunct));
  if (cjk) emit(cjk, cjkRange(cjkPunct));
  return out;
}

// src/css/generator.ts
function scopeSelector(sel, cls) {
  if (sel.startsWith(".markdown-rendered")) {
    const rest = sel.slice(".markdown-rendered".length);
    return [`.markdown-rendered.${cls}${rest}`, `.${cls} .markdown-rendered${rest}`];
  }
  if (sel.startsWith(".markdown-source-view")) {
    return [`.markdown-source-view.${cls}${sel.slice(".markdown-source-view".length)}`];
  }
  return [`.${cls} ${sel}`];
}
function themed(sels, mode) {
  if (mode === "dark") {
    return [...sels.map((s) => `body.theme-dark ${s}`), ...sels.map((s) => `.${PREVIEW_CLASS}.${FORCE_DARK} ${s}`)];
  }
  return [...sels, ...sels.map((s) => `.${PREVIEW_CLASS}.${FORCE_LIGHT} ${s}`)];
}
function rule(sels, decls2, important) {
  if (!sels.length || !decls2.length) return "";
  const imp = important ? " !important" : "";
  return `${sels.join(",\n")} {
${decls2.map(([k, v]) => `  ${k}: ${v}${imp};`).join("\n")}
}`;
}
function familyName(p, cjkPunct) {
  const key = `${p.fontFamilyLatin ?? ""}|${p.fontFamilyCJK ?? ""}|${cjkPunct ? 1 : 0}`;
  let h = 0;
  for (let i = 0; i < key.length; i++) h = Math.imul(h, 31) + key.charCodeAt(i) >>> 0;
  return `${FONT_PREFIX}_${h.toString(36)}`;
}
function quoteList(names) {
  return names.map((n) => `"${n}"`).join(", ");
}
function fontFamilyValue(fam, p, fallbackVar) {
  const parts = [`"${fam}"`];
  if (p.fontFamilyLatin) parts.push(quoteList(fontNameVariants(p.fontFamilyLatin)));
  if (p.fontFamilyCJK) parts.push(quoteList(fontNameVariants(p.fontFamilyCJK)));
  parts.push(fallbackVar);
  return parts.join(", ");
}
function allowed(key, prop) {
  const fields = getElement(key).fields;
  if (prop === "lineHeightPt") return fields.includes("lineHeight");
  return fields.includes(prop);
}
function filterProps(key, p) {
  const out = {};
  for (const k of Object.keys(p)) if (allowed(key, k)) out[k] = p[k];
  return out;
}
var INHERITABLE = ["font-family", "font-size", "font-weight", "font-style", "color", "line-height", "letter-spacing", "text-align", "text-indent"];
function decls(key, p, fam, layer) {
  const out = [];
  const isCode = key === "code";
  if (layer === "spacing") {
    const lh = { multiple: p.lineHeight, fixedPt: p.lineHeightPt };
    if (p.spaceBefore !== void 0) out.push(["padding-top", spacingCss(p.spaceBefore, lh)]);
    if (p.spaceAfter !== void 0) out.push(["padding-bottom", spacingCss(p.spaceAfter, lh)]);
    return out;
  }
  if (p.fontFamilyCJK || p.fontFamilyLatin) out.push(["font-family", fontFamilyValue(fam, p, isCode ? "var(--font-monospace)" : "var(--font-text)")]);
  if (p.fontSize !== void 0 && !isCode) out.push(["font-size", fontSizeCss(p.fontSize)]);
  if (p.fontWeight) out.push(["font-weight", p.fontWeight]);
  if (p.fontStyle) out.push(["font-style", p.fontStyle]);
  if (p.color) out.push(["color", p.color]);
  if (p.textAlign) out.push(["text-align", p.textAlign]);
  if (p.lineHeightPt !== void 0) out.push(["line-height", fixedLineHeightCss(p.lineHeightPt)]);
  else if (p.lineHeight !== void 0) out.push(["line-height", String(round(p.lineHeight, 3))]);
  if (layer === "block") {
    const lh = { multiple: p.lineHeight, fixedPt: p.lineHeightPt };
    if (p.spaceBefore !== void 0) out.push(["margin-top", spacingCss(p.spaceBefore, lh)]);
    if (p.spaceAfter !== void 0) out.push(["margin-bottom", spacingCss(p.spaceAfter, lh)]);
  }
  if (p.firstLineIndent !== void 0) out.push(["text-indent", p.firstLineIndent > 0 ? `${round(p.firstLineIndent, 2)}em` : "0"]);
  if (p.letterSpacing !== void 0) out.push(["letter-spacing", p.letterSpacing > 0 ? `${round(p.letterSpacing, 3)}em` : "normal"]);
  return out;
}
function innerDecls(block) {
  return block.filter(([k]) => INHERITABLE.includes(k)).map(([k]) => [k, "inherit"]);
}
function sameProps(a, b) {
  return JSON.stringify(sortKeys(a)) === JSON.stringify(sortKeys(b));
}
function sortKeys(o) {
  const r = {};
  for (const k of Object.keys(o).sort()) r[k] = o[k];
  return r;
}
function generateSet(set, scopeCls, data, important, seenFamilies) {
  const out = { faces: [], rules: [], print: [] };
  const sc = (sels) => scopeCls ? sels.flatMap((s) => scopeSelector(s, scopeCls)) : sels;
  const scPrint = (sels) => scopeCls ? sels.map((s) => `.${scopeCls} ${s}`) : sels;
  for (const key of STYLE_ELEMENT_KEYS) {
    if (key === "inline") continue;
    const light = filterProps(key, resolveProps(set, key, "light"));
    const darkRaw = filterProps(key, resolveProps(set, key, "dark"));
    const modes = [["light", light]];
    if (!sameProps(light, darkRaw)) modes.push(["dark", darkRaw]);
    const S = selectorsFor(key);
    for (const [mode, p] of modes) {
      if (!Object.keys(p).length) {
        if (mode === "dark") {
        }
        continue;
      }
      const fam = familyName(p, set.options.cjkPunctuation);
      if ((p.fontFamilyLatin || p.fontFamilyCJK) && !seenFamilies.has(fam)) {
        seenFamilies.add(fam);
        out.faces.push(...fontFaceRules({ family: fam, latin: p.fontFamilyLatin, cjk: p.fontFamilyCJK, cjkPunct: set.options.cjkPunctuation, faces: data.fontFaces }));
      }
      if (key === "code") {
        const famDecl = decls(key, p, fam, "edit").filter(([k]) => k === "font-family");
        out.rules.push(rule(themed(sc([...S.read, ...S.edit]), mode), famDecl, important));
        if (p.fontSize !== void 0) {
          const size = [["font-size", fontSizeCss(p.fontSize)]];
          out.rules.push(rule(themed(sc([".markdown-rendered pre", ".markdown-source-view.mod-cm6 .HyperMD-codeblock"]), mode), size, important));
          out.rules.push(rule(themed(sc([".markdown-rendered pre code"]), mode), [["font-size", "inherit"]], important));
        }
        if (mode === "light") {
          out.print.push(rule(scPrint(S.print), famDecl, important));
          if (p.fontSize !== void 0) out.print.push(rule(scPrint(["pre"]), [["font-size", fontSizeCss(p.fontSize)]], important));
        }
        continue;
      }
      const block = decls(key, p, fam, "block");
      const edit = decls(key, p, fam, "edit");
      const inner = innerDecls(block);
      out.rules.push(rule(themed(sc(S.read), mode), block, important));
      if (S.readInner.length) out.rules.push(rule(themed(sc(S.readInner), mode), inner, important));
      out.rules.push(rule(themed(sc(S.edit), mode), edit, important));
      if (S.editInner.length) out.rules.push(rule(themed(sc(S.editInner), mode), innerDecls(edit), important));
      if (S.editSpacing.length) out.rules.push(rule(themed(sc(S.editSpacing), mode), decls(key, p, fam, "spacing"), important));
      if (mode === "light") {
        out.print.push(rule(scPrint(S.print), block, important));
        if (S.printInner.length) out.print.push(rule(scPrint(S.printInner), inner, important));
      }
    }
  }
  for (const mode of ["light", "dark"]) {
    const p = resolveProps(set, "p", mode);
    if (mode === "dark" && sameProps(p, resolveProps(set, "p", "light"))) continue;
    if (typeof p.firstLineIndent === "number") {
      out.rules.push(rule(themed(sc([`.markdown-rendered .${INDENT_CLASS}`]), mode), [["width", `${round(p.firstLineIndent, 2)}em`]], important));
    }
  }
  const varScope = (mode) => {
    if (scopeCls) {
      return mode === "dark" ? [`body.theme-dark .${scopeCls}`, `.${PREVIEW_CLASS}.${FORCE_DARK} .${scopeCls}`] : [`.${scopeCls}`, `.${PREVIEW_CLASS}.${FORCE_LIGHT} .${scopeCls}`];
    }
    return mode === "dark" ? ["body.theme-dark", `.${PREVIEW_CLASS}.${FORCE_DARK}`] : ["body", `.${PREVIEW_CLASS}.${FORCE_LIGHT}`];
  };
  const inlineLight = set.elements.inline.light;
  const inlineDark = set.elements.inline.separate ? set.elements.inline.dark : inlineLight;
  for (const [mode, p] of [["light", inlineLight], ["dark", inlineDark]]) {
    if (mode === "dark" && !set.elements.inline.separate) continue;
    const v = [];
    if (p.boldColor) v.push(["--bold-color", p.boldColor]);
    if (p.linkColor) v.push(["--link-color", p.linkColor], ["--link-color-hover", p.linkColor], ["--link-external-color", p.linkColor], ["--link-external-color-hover", p.linkColor]);
    if (v.length) out.rules.push(rule(varScope(mode), v, important));
  }
  if (set.options.contentWidth) {
    const body = resolveProps(set, "p", "light");
    const k = set.options.contentWidth * ((body.fontSize ?? 12) / 12) * (1 + (body.letterSpacing ?? 0));
    out.rules.push(rule(varScope("light"), [["--file-line-width", `calc(var(--font-text-size) * ${round(k, 3)})`]], important));
  }
  return out;
}
function generateCss(data, options = {}) {
  const important = !(options.reducePriority ?? data.reducePriority);
  const faces = [];
  const rules = [];
  const print = [];
  const seenFamilies = /* @__PURE__ */ new Set();
  const ordered = [...data.sets].sort((a, b) => Number(b.id === data.activeSetId) - Number(a.id === data.activeSetId));
  ordered.forEach((set) => {
    const isActive = set.id === data.activeSetId;
    const r2 = generateSet(set, isActive ? null : set.cssClass, data, important, seenFamilies);
    faces.push(...r2.faces);
    rules.push(...r2.rules);
    print.push(...r2.print);
  });
  const parts = [];
  const f = faces.filter(Boolean);
  const r = rules.filter(Boolean);
  const p = print.filter(Boolean);
  if (f.length) parts.push("/* \u4E2D\u82F1\u6587\u5206\u5B57\u4F53\uFF08\u81EA\u52A8\u751F\u6210\uFF09 */\n" + f.join("\n"));
  if (r.length) parts.push(r.join("\n\n"));
  if (p.length) parts.push("@media print {\n" + p.join("\n\n").split("\n").map((l) => l ? "	" + l : l).join("\n") + "\n}");
  return parts.join("\n\n");
}
function anyIndent(data) {
  return data.sets.some((s) => ["light", "dark"].some((m) => typeof resolveProps(s, "p", m).firstLineIndent === "number"));
}

// src/css/sheet.ts
var sheet = null;
function attach(s) {
  if (!document.adoptedStyleSheets.includes(s)) {
    document.adoptedStyleSheets = [...document.adoptedStyleSheets, s];
  }
}
function ensure() {
  if (!sheet) sheet = new CSSStyleSheet();
  attach(sheet);
  return sheet;
}
function setSheetCss(css) {
  const s = ensure();
  s.replaceSync(css);
}
function detachSheet() {
  const s = sheet;
  if (!s || !document.adoptedStyleSheets.includes(s)) return () => {
  };
  document.adoptedStyleSheets = document.adoptedStyleSheets.filter((x) => x !== s);
  return () => attach(s);
}
function disposeSheet() {
  if (!sheet) return;
  document.adoptedStyleSheets = document.adoptedStyleSheets.filter((x) => x !== sheet);
  sheet = null;
}

// src/fonts.ts
var JUNK = /^(Wingdings|Webdings|Symbol|Marlett|Bookshelf Symbol|MS Reference|MT Extra|Segoe MDL2 Assets|Segoe Fluent Icons|Segoe UI Emoji|Segoe UI Symbol|Segoe UI Historic|HoloLens MDL2 Assets|SimSun-ExtB|SimSun-ExtG|MingLiU-ExtB|PMingLiU-ExtB|MingLiU_HKSCS-ExtB|Terminal|Fixedsys|Modern|Roman|Script|Small Fonts|System|Apple Color Emoji|Noto Color Emoji)$/i;
var REGULAR = /^(regular|normal|book|roman|medium|w3|w4|light)$/i;
var BOLD = /^(bold|w6|w7|semibold|demibold|heavy)$/i;
var cache = null;
var pending = null;
async function queryFaces() {
  const w = window;
  if (typeof w.queryLocalFonts !== "function") return [];
  try {
    const faces = await w.queryLocalFonts();
    return Array.isArray(faces) ? faces : [];
  } catch (e) {
    console.warn("[\u7248\u5FC3] \u8BFB\u53D6\u672C\u673A\u5B57\u4F53\u5931\u8D25", e);
    return [];
  }
}
function group(raw) {
  const map = /* @__PURE__ */ new Map();
  for (const f of raw) {
    const family = (f.family ?? "").trim();
    if (!family || family.startsWith("@") || JUNK.test(family)) continue;
    let g = map.get(family);
    if (!g) map.set(family, g = { family, reg: [], bold: [], all: [] });
    g.all.push(f);
    const st = (f.style ?? "").trim();
    if (REGULAR.test(st)) g.reg.push(f);
    else if (BOLD.test(st)) g.bold.push(f);
  }
  const names = (faces) => Array.from(new Set(faces.flatMap((f) => [f.fullName, f.postscriptName]).filter((x) => !!x && !/["'\\;{}<>]/.test(x)))).slice(0, 4);
  const out = [];
  for (const g of map.values()) {
    g.reg.sort((a, b) => Number(!/^regular$/i.test(a.style ?? "")) - Number(!/^regular$/i.test(b.style ?? "")));
    g.bold.sort((a, b) => Number(!/^bold$/i.test(a.style ?? "")) - Number(!/^bold$/i.test(b.style ?? "")));
    const reg = g.reg.length ? g.reg : g.all.slice(0, 1);
    out.push({ family: g.family, name: displayFontName(g.family), cjk: looksCJKFont(g.family), faces: { regular: names(reg), bold: names(g.bold) } });
  }
  out.sort((a, b) => a.cjk === b.cjk ? a.name.localeCompare(b.name, "zh-CN") : a.cjk ? -1 : 1);
  return out;
}
function loadFonts() {
  if (cache) return Promise.resolve(cache);
  if (!pending) {
    pending = queryFaces().then((raw) => {
      cache = group(raw);
      pending = null;
      return cache;
    });
  }
  return pending;
}
function fontsLoaded() {
  return cache !== null;
}
function cachedFonts() {
  return cache ?? [];
}
function findFont(name) {
  if (!cache) return void 0;
  const vs = fontNameVariants(name).map((v) => v.toLowerCase());
  return cache.find((f) => vs.includes(f.family.toLowerCase()) || vs.includes(f.name.toLowerCase()));
}
function facesFor(name) {
  return findFont(name)?.faces ?? null;
}
var canvas = null;
var installedCache = /* @__PURE__ */ new Map();
function measure(font) {
  if (!canvas) canvas = createEl("canvas");
  const ctx = canvas.getContext("2d");
  if (!ctx) return 0;
  ctx.font = font;
  return ctx.measureText("\u6C38\u548C\u4E5D\u5E74 Hamburgefonstiv 0123").width;
}
function isFontInstalled(name) {
  if (cache && cache.length) return !!findFont(name);
  if (installedCache.has(name)) return installedCache.get(name);
  let ok = false;
  try {
    for (const v of fontNameVariants(name)) {
      for (const base of ["monospace", "serif", "sans-serif"]) {
        if (Math.abs(measure(`32px "${v}", ${base}`) - measure(`32px ${base}`)) > 0.5) {
          ok = true;
          break;
        }
      }
      if (ok) break;
    }
  } catch {
    ok = true;
  }
  installedCache.set(name, ok);
  return ok;
}
function resetInstalledCache() {
  installedCache.clear();
}

// src/indent.ts
var P_SELECTOR = "p:not(li p):not(blockquote p):not(.callout p)";
function hasTextSibling(node, dir) {
  let n = dir === "before" ? node.previousSibling : node.nextSibling;
  while (n) {
    if (n.nodeType === Node.TEXT_NODE) {
      if ((n.textContent ?? "").trim()) return true;
    } else if (n.nodeType === Node.ELEMENT_NODE) {
      const el = n;
      if (!el.classList.contains(INDENT_CLASS) && el.tagName !== "BR" && (el.textContent ?? "").trim()) return true;
    }
    n = dir === "before" ? n.previousSibling : n.nextSibling;
  }
  return false;
}
function applyIndent(root, enabled) {
  const ps = [];
  if (root.tagName === "P" && root.matches(P_SELECTOR)) ps.push(root);
  root.querySelectorAll(P_SELECTOR).forEach((p) => ps.push(p));
  for (const p of ps) {
    p.querySelectorAll(`span.${INDENT_CLASS}`).forEach((s) => s.remove());
    if (!enabled) continue;
    for (const br of Array.from(p.querySelectorAll("br"))) {
      if (!hasTextSibling(br, "before") || !hasTextSibling(br, "after")) continue;
      br.after(createSpan({ cls: INDENT_CLASS }));
    }
  }
}
function applyIndentEverywhere(enabled) {
  document.querySelectorAll(".markdown-rendered").forEach((el) => applyIndent(el, enabled));
}
function removeIndentSpans() {
  document.querySelectorAll(`span.${INDENT_CLASS}`).forEach((s) => s.remove());
}

// src/numbering-runtime.ts
var import_state = require("@codemirror/state");
var import_view = require("@codemirror/view");
var import_obsidian = require("obsidian");

// src/numbering.ts
var DIGITS = "\u96F6\u4E00\u4E8C\u4E09\u56DB\u4E94\u516D\u4E03\u516B\u4E5D";
function chineseNumber(n) {
  if (n <= 0) return String(n);
  if (n < 10) return DIGITS[n];
  if (n < 20) return "\u5341" + (n % 10 ? DIGITS[n % 10] : "");
  if (n < 100) return DIGITS[Math.floor(n / 10)] + "\u5341" + (n % 10 ? DIGITS[n % 10] : "");
  return String(n);
}
function formatNumber(style, depth, counters) {
  if (style === "gongwen") {
    const n = counters[depth];
    switch (depth) {
      case 0:
        return `${chineseNumber(n)}\u3001`;
      case 1:
        return `\uFF08${chineseNumber(n)}\uFF09`;
      case 2:
        return `${n}. `;
      case 3:
        return `\uFF08${n}\uFF09`;
      default:
        return "";
    }
  }
  if (style === "thesis") return counters.slice(0, depth + 1).join(".") + " ";
  return "";
}
function maxDepth(style) {
  return style === "gongwen" ? 4 : style === "thesis" ? 6 : 0;
}
function scanHeadings(lines) {
  const out = [];
  let i = 0;
  if (lines[0]?.trim() === "---") {
    for (i = 1; i < lines.length; i++) if (/^(---|\.\.\.)\s*$/.test(lines[i])) {
      i++;
      break;
    }
    if (i >= lines.length) i = 0;
  }
  let fence = null;
  for (; i < lines.length; i++) {
    const t = lines[i];
    const f = t.match(/^\s{0,3}(`{3,}|~{3,})/);
    if (f) {
      if (!fence) fence = f[1][0];
      else if (f[1][0] === fence) fence = null;
      continue;
    }
    if (fence) continue;
    const m = t.match(/^\s{0,3}(#{1,6})\s+\S/);
    if (m) out.push({ line: i, level: m[1].length });
  }
  return out;
}
function computeNumbers(headings, style, startLevel) {
  const res = /* @__PURE__ */ new Map();
  if (style === "none") return res;
  const depthMax = maxDepth(style);
  const counters = [];
  for (const h of headings) {
    if (h.level < startLevel) {
      counters.length = 0;
      continue;
    }
    const depth = h.level - startLevel;
    if (depth >= depthMax) continue;
    for (let d = 0; d < depth; d++) if (!counters[d]) counters[d] = 1;
    counters[depth] = (counters[depth] ?? 0) + 1;
    counters.length = depth + 1;
    const text = formatNumber(style, depth, counters);
    if (text) res.set(h.line, text);
  }
  return res;
}
function numbersForText(text, style, startLevel) {
  return computeNumbers(scanHeadings(text.split("\n")), style, startLevel);
}

// src/numbering-runtime.ts
var textCache = /* @__PURE__ */ new Map();
function numbersCached(path, text, set) {
  const { style, startLevel } = set.options.numbering;
  const key = `${style}:${startLevel}`;
  const hit = textCache.get(path);
  if (hit && hit.text === text && hit.style === key) return hit.nums;
  const nums = numbersForText(text, style, startLevel);
  textCache.set(path, { text, style: key, nums });
  if (textCache.size > 50) textCache.delete(textCache.keys().next().value);
  return nums;
}
function setNumberSpan(h, text) {
  h.querySelectorAll(`:scope > .${NUM_CLASS}`).forEach((s) => s.remove());
  if (!text) return;
  const span = createSpan({ cls: NUM_CLASS, text, attr: { "aria-hidden": "true" } });
  h.prepend(span);
}
function numberingPostProcessor(resolve) {
  return (el, ctx) => {
    if (el.closest(`.${PREVIEW_CLASS}`)) return;
    const heads = el.matches("h1,h2,h3,h4,h5,h6") ? [el] : Array.from(el.querySelectorAll("h1,h2,h3,h4,h5,h6"));
    if (!heads.length) return;
    const set = resolve(ctx.sourcePath);
    if (set.options.numbering.style === "none") {
      heads.forEach((h) => setNumberSpan(h, void 0));
      return;
    }
    const info = ctx.getSectionInfo(el);
    if (!info) return;
    const nums = numbersCached(ctx.sourcePath, info.text, set);
    if (heads.length === 1) {
      setNumberSpan(heads[0], nums.get(info.lineStart));
      return;
    }
    const lines = info.text.split("\n").slice(info.lineStart, info.lineEnd + 1);
    const local = scanHeadings(lines).map((h) => h.line + info.lineStart);
    heads.forEach((h, i) => setNumberSpan(h, local[i] !== void 0 ? nums.get(local[i]) : void 0));
  };
}
function numberRendered(root, markdown, set) {
  const { style, startLevel } = set.options.numbering;
  const heads = scanHeadings(markdown.split("\n"));
  const nums = computeNumbers(heads, style, startLevel);
  const els = Array.from(root.querySelectorAll("h1,h2,h3,h4,h5,h6"));
  els.forEach((h, i) => setNumberSpan(h, heads[i] ? nums.get(heads[i].line) : void 0));
}
var NumWidget = class extends import_view.WidgetType {
  constructor(text, level) {
    super();
    this.text = text;
    this.level = level;
  }
  eq(other) {
    return other.text === this.text && other.level === this.level;
  }
  toDOM() {
    return createSpan({ cls: `${NUM_CLASS} cm-${NUM_CLASS} cm-header cm-header-${this.level}`, text: this.text, attr: { "aria-hidden": "true" } });
  }
  ignoreEvent() {
    return false;
  }
};
function numberingEditorExtension(resolve, version) {
  return import_view.ViewPlugin.fromClass(
    class {
      constructor(view) {
        this.ver = -1;
        this.decorations = this.build(view);
      }
      update(u) {
        if (u.docChanged || u.viewportChanged || this.ver !== version()) this.decorations = this.build(u.view);
      }
      build(view) {
        this.ver = version();
        const b = new import_state.RangeSetBuilder();
        let path = "";
        try {
          path = view.state.field(import_obsidian.editorInfoField)?.file?.path ?? "";
        } catch {
        }
        const set = resolve(path);
        const { style, startLevel } = set.options.numbering;
        if (style === "none") return b.finish();
        const doc = view.state.doc;
        const lines = [];
        for (let i = 1; i <= doc.lines; i++) lines.push(doc.line(i).text);
        const heads = scanHeadings(lines);
        const levels = new Map(heads.map((h) => [h.line, h.level]));
        const nums = computeNumbers(heads, style, startLevel);
        const sorted = Array.from(nums.entries()).sort((a, b2) => a[0] - b2[0]);
        for (const [lineIdx, text] of sorted) {
          const line = doc.line(lineIdx + 1);
          const m = line.text.match(/^\s{0,3}#{1,6}\s+/);
          const pos = line.from + (m ? m[0].length : 0);
          b.add(pos, pos, import_view.Decoration.widget({ widget: new NumWidget(text, levels.get(lineIdx) ?? 1), side: -1 }));
        }
        return b.finish();
      }
    },
    { decorations: (v) => v.decorations }
  );
}

// src/probe.ts
var import_obsidian2 = require("obsidian");
var GENERIC = /^(sans-serif|serif|monospace|cursive|fantasy|system-ui|ui-\w+|inherit|initial|unset|revert|-apple-system|BlinkMacSystemFont|emoji|math)$/i;
function parseFamilies(v) {
  return v.split(",").map((s) => s.trim().replace(/^["']|["']$/g, "").trim()).filter((s) => s && !GENERIC.test(s) && !s.startsWith("var(") && !/^DocStyleFont_/i.test(s) && !/emoji/i.test(s));
}
function isMac() {
  return import_obsidian2.Platform.isMacOS;
}
function defaultCJKFont() {
  return isMac() ? "\u82F9\u65B9-\u7B80" : "\u5FAE\u8F6F\u96C5\u9ED1";
}
function defaultLatinFont() {
  return isMac() ? "Helvetica Neue" : "Segoe UI";
}
function buildSample(view) {
  view.createDiv({ cls: "inline-title", text: "T" });
  for (let i = 1; i <= 6; i++) view.createEl("h" + i, { text: "H" });
  view.createEl("p", { text: "P", attr: { "data-k": "p" } });
  view.createEl("ul").createEl("li", { text: "L" });
  view.createEl("blockquote").createEl("p", { text: "Q" });
  view.createEl("table").createEl("tbody").createEl("tr").createEl("td", { text: "T" });
  view.createDiv({ cls: "callout" }).createDiv({ cls: "callout-content" }).createEl("p", { text: "C" });
  view.createEl("pre").createEl("code", { text: "C" });
  const last = view.createEl("p");
  last.createEl("strong", { text: "B" });
  last.createEl("a", { cls: "internal-link", text: "A", href: "#" });
}
function read(el, basePx, key) {
  if (!el) return {};
  const cs = getComputedStyle(el);
  const fs = parseFloat(cs.fontSize) || basePx;
  const lhPx = parseFloat(cs.lineHeight);
  const lh = Number.isFinite(lhPx) ? lineHeightFromPx(lhPx, fs) : 1.5;
  const fams = parseFamilies(cs.fontFamily);
  const out = {
    fontSize: pxToPt(fs, basePx),
    fontWeight: weightFromComputed(cs.fontWeight),
    fontStyle: cs.fontStyle === "italic" ? "italic" : "normal",
    color: rgbToHex(cs.color) ?? void 0,
    textAlign: ["left", "center", "right", "justify"].includes(cs.textAlign) ? cs.textAlign : "left",
    lineHeight: lh,
    spaceBefore: spacingLinesFromPx(parseFloat(cs.marginTop) || 0, Number.isFinite(lhPx) ? lhPx : fs * lh),
    spaceAfter: spacingLinesFromPx(parseFloat(cs.marginBottom) || 0, Number.isFinite(lhPx) ? lhPx : fs * lh),
    firstLineIndent: emFromPx(parseFloat(cs.textIndent) || 0, fs),
    letterSpacing: cs.letterSpacing === "normal" ? 0 : emFromPx(parseFloat(cs.letterSpacing) || 0, fs, 3)
  };
  const cjk = fams.find(looksCJKFont);
  const latin = fams.find((f) => !looksCJKFont(f));
  out.fontFamilyCJK = cjk ? displayFontName(cjk) : key === "code" ? void 0 : defaultCJKFont();
  out.fontFamilyLatin = latin ? displayFontName(latin) : defaultLatinFont();
  return out;
}
function cssVar(el, name) {
  return getComputedStyle(el).getPropertyValue(name).trim();
}
function toHex(c) {
  if (!c) return "";
  if (c.startsWith("#")) return c.toUpperCase();
  return rgbToHex(c) ?? c;
}
var cached = null;
function invalidateProbe() {
  cached = null;
}
function probeTheme() {
  if (cached) return cached;
  const restoreSheet = detachSheet();
  const host = document.body.createDiv();
  host.addClass("doc-style-probe");
  host.setAttr("aria-hidden", "true");
  const view = host.createDiv({ cls: "markdown-preview-view markdown-rendered" });
  buildSample(view);
  try {
    const basePx = parseFloat(cssVar(document.body, "--font-text-size")) || parseFloat(getComputedStyle(view).fontSize) || 16;
    const els = {};
    els.title = read(view.querySelector(".inline-title"), basePx, "title");
    for (let i = 1; i <= 6; i++) els["h" + i] = read(view.querySelector("h" + i), basePx, "h" + i);
    els.p = read(view.querySelector('p[data-k="p"]'), basePx, "p");
    els.list = read(view.querySelector("li"), basePx, "list");
    els.blockquote = read(view.querySelector("blockquote"), basePx, "blockquote");
    els.table = read(view.querySelector("table"), basePx, "table");
    els.callout = read(view.querySelector(".callout"), basePx, "callout");
    els.code = read(view.querySelector("pre"), basePx, "code");
    els.global = { ...els.p, fontSize: void 0 };
    const strong = view.querySelector("strong");
    const link = view.querySelector("a");
    els.inline = {
      boldColor: strong ? rgbToHex(getComputedStyle(strong).color) ?? void 0 : void 0,
      linkColor: link ? rgbToHex(getComputedStyle(link).color) ?? void 0 : void 0
    };
    const isDark = document.body.hasClass("theme-dark");
    const background = toHex(cssVar(document.body, "--background-primary")) || (isDark ? "#1E1E1E" : "#FFFFFF");
    const other = host.createDiv({ cls: isDark ? "theme-light" : "theme-dark" });
    const otherBg = toHex(cssVar(other, "--background-primary"));
    const otherBackground = otherBg && otherBg !== background ? otherBg : isDark ? "#FFFFFF" : "#1E1E1E";
    cached = { basePx, background, otherBackground, elements: els, isDark };
    return cached;
  } finally {
    host.remove();
    restoreSheet();
  }
}

// src/schema.ts
var SCHEMA_VERSION = 3;
function emptyElement() {
  return { separate: false, light: {}, dark: {} };
}
function defaultOptions() {
  return { cjkPunctuation: true, h1InlineTitle: false, contentWidth: null, numbering: { style: "none", startLevel: 2 } };
}
function emptyElements() {
  const out = {};
  for (const k of ELEMENT_KEYS) out[k] = emptyElement();
  return out;
}
var idSeq = 0;
function newId() {
  idSeq = (idSeq + 1) % 1e3;
  return Date.now().toString(36) + idSeq.toString(36) + Math.floor(Math.random() * 1296).toString(36);
}
function cssClassFor(id) {
  return "ds-" + id.replace(/[^a-z0-9]/gi, "").toLowerCase();
}
function newStyleSet(name) {
  const id = newId();
  return { id, name, cssClass: cssClassFor(id), elements: emptyElements(), options: defaultOptions() };
}
function defaultData() {
  const set = newStyleSet("\u6211\u7684\u6837\u5F0F");
  return {
    schemaVersion: SCHEMA_VERSION,
    activeSetId: set.id,
    sets: [set],
    reducePriority: false,
    onboarded: false,
    firstChangeTipShown: false,
    fontFaces: {},
    recentFonts: []
  };
}
var RANGES = {
  fontSize: [6, 72],
  lineHeight: [1, 3],
  lineHeightPt: [6, 72],
  spaceBefore: [0, 5],
  spaceAfter: [0, 5],
  firstLineIndent: [0, 4],
  letterSpacing: [0, 0.3]
};
var ENUMS = {
  fontWeight: ["400", "700"],
  fontStyle: ["italic", "normal"],
  textAlign: ["left", "center", "right", "justify"]
};
var WEIGHT_MAP = { "100": "400", "200": "400", "300": "400", "500": "400", "600": "700", "800": "700", "900": "700" };
var COLOR_PROPS = ["color", "linkColor", "boldColor"];
var FONT_PROPS = ["fontFamilyCJK", "fontFamilyLatin"];
function isObj(v) {
  return typeof v === "object" && v !== null && !Array.isArray(v);
}
function cleanFontName(v) {
  if (typeof v !== "string") return null;
  const s = v.replace(/["'\\;{}<>]/g, "").trim();
  if (!s || s.length > 64) return null;
  if (!/^[\w\u4e00-\u9fa5\u3400-\u4dbf][\w \u4e00-\u9fa5\u3400-\u4dbf\-.,+()（）_]*$/.test(s)) return null;
  return s;
}
var HEX = /^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/;
function cleanColor(v) {
  if (typeof v !== "string") return null;
  const s = v.trim();
  if (!s || s.length > 64) return null;
  if (/[;{}<>]/.test(s) || /url\s*\(|expression\s*\(|javascript:|@import/i.test(s)) return null;
  if (HEX.test(s)) return normalizeHex(s);
  if (/^var\(--[a-z0-9-]+\)$/i.test(s)) return s;
  if (/^(rgb|rgba|hsl|hsla)\(\s*[\d.%\s,/]+\)$/i.test(s)) return s;
  return null;
}
function normalizeHex(s) {
  const e = s.trim();
  if (!HEX.test(e)) return e;
  return (e.length === 4 ? "#" + e[1] + e[1] + e[2] + e[2] + e[3] + e[3] : e).toUpperCase();
}
function cleanProps(raw) {
  const out = {};
  if (!isObj(raw)) return out;
  for (const key of ALL_PROPS) {
    const v = raw[key];
    if (v === void 0 || v === null || v === "") continue;
    const range = RANGES[key];
    if (range) {
      const n = typeof v === "number" ? v : Number(v);
      if (Number.isFinite(n) && n >= range[0] && n <= range[1]) out[key] = Math.round(n * 1e3) / 1e3;
      continue;
    }
    const en = ENUMS[key];
    if (en) {
      let s = typeof v === "string" || typeof v === "number" ? String(v) : "";
      if (key === "fontWeight") s = WEIGHT_MAP[s] ?? s;
      if (en.includes(s)) out[key] = s;
      continue;
    }
    if (COLOR_PROPS.includes(key)) {
      const c = cleanColor(v);
      if (c) out[key] = c;
      continue;
    }
    if (FONT_PROPS.includes(key)) {
      const f = cleanFontName(v);
      if (f) out[key] = f;
    }
  }
  if (out.lineHeightPt !== void 0) delete out.lineHeight;
  return out;
}
function cleanElement(raw) {
  const e = emptyElement();
  if (!isObj(raw)) return e;
  e.separate = raw.separate === true;
  e.light = cleanProps(raw.light);
  e.dark = e.separate ? cleanProps(raw.dark) : {};
  return e;
}
function cleanOptions(raw) {
  const o = defaultOptions();
  if (!isObj(raw)) return o;
  if (typeof raw.cjkPunctuation === "boolean") o.cjkPunctuation = raw.cjkPunctuation;
  if (typeof raw.h1InlineTitle === "boolean") o.h1InlineTitle = raw.h1InlineTitle;
  const w = Number(raw.contentWidth);
  if (raw.contentWidth !== null && raw.contentWidth !== void 0 && Number.isFinite(w) && w >= 20 && w <= 80) o.contentWidth = Math.round(w);
  const num = raw.numbering;
  if (isObj(num)) {
    const st = num.style;
    if (st === "none" || st === "gongwen" || st === "thesis") o.numbering.style = st;
    const lv = Number(num.startLevel);
    if (Number.isInteger(lv) && lv >= 1 && lv <= 3) o.numbering.startLevel = lv;
  }
  return o;
}
function cleanStyleSet(raw, fallbackName = "\u5BFC\u5165\u7684\u6837\u5F0F") {
  const s = newStyleSet(fallbackName);
  if (!isObj(raw)) return s;
  if (typeof raw.id === "string" && /^[a-z0-9]{4,32}$/i.test(raw.id)) {
    s.id = raw.id;
    s.cssClass = cssClassFor(raw.id);
  }
  if (typeof raw.name === "string" && raw.name.trim()) s.name = raw.name.trim().slice(0, 40);
  if (typeof raw.cssClass === "string" && /^[a-z][a-z0-9-]{1,40}$/.test(raw.cssClass)) s.cssClass = raw.cssClass;
  const els = isObj(raw.elements) ? raw.elements : {};
  for (const k of ELEMENT_KEYS) s.elements[k] = cleanElement(els[k]);
  s.options = cleanOptions(raw.options);
  return s;
}
function migrateV1Props(raw) {
  if (!isObj(raw)) return raw;
  const out = { ...raw };
  const ps = Number(raw.paragraphSpacing);
  if (raw.paragraphSpacing !== void 0 && Number.isFinite(ps)) {
    out.spaceBefore = ps / 2;
    out.spaceAfter = ps / 2;
  }
  delete out.paragraphSpacing;
  return out;
}
function migrateV1(raw) {
  const elements = {};
  const els = isObj(raw.elements) ? raw.elements : {};
  for (const k of Object.keys(els)) {
    const e = els[k];
    if (!isObj(e)) continue;
    elements[k] = { separate: e.separate, light: migrateV1Props(e.light), dark: migrateV1Props(e.dark) };
  }
  const set = { name: typeof raw.name === "string" ? raw.name : "\u6211\u7684\u6837\u5F0F", elements, options: {} };
  return { schemaVersion: SCHEMA_VERSION, reducePriority: raw.reducePriority === true, sets: [set], onboarded: true };
}
function loadData(raw) {
  const d = defaultData();
  if (!isObj(raw)) return d;
  let src2 = raw;
  const ver = Number(raw.schemaVersion) || 1;
  if (ver < 2 || !Array.isArray(raw.sets)) src2 = migrateV1(raw);
  const sets = [];
  const seen = /* @__PURE__ */ new Set();
  for (const r of Array.isArray(src2.sets) ? src2.sets : []) {
    const s = cleanStyleSet(r);
    if (seen.has(s.id)) {
      s.id = newId();
      s.cssClass = cssClassFor(s.id);
    }
    seen.add(s.id);
    sets.push(s);
  }
  if (sets.length) d.sets = sets;
  const activeId = src2.activeSetId;
  d.activeSetId = typeof activeId === "string" && d.sets.some((s) => s.id === activeId) ? activeId : d.sets[0].id;
  d.reducePriority = src2.reducePriority === true;
  d.onboarded = src2.onboarded === true;
  d.firstChangeTipShown = src2.firstChangeTipShown === true;
  if (isObj(src2.fontFaces)) {
    for (const [fam, f] of Object.entries(src2.fontFaces)) {
      const name = cleanFontName(fam);
      if (!name || !isObj(f)) continue;
      const pick = (a) => Array.isArray(a) ? a.map(cleanFontName).filter((x) => !!x).slice(0, 6) : [];
      d.fontFaces[name] = { regular: pick(f.regular), bold: pick(f.bold) };
    }
  }
  if (Array.isArray(src2.recentFonts)) d.recentFonts = src2.recentFonts.map(cleanFontName).filter((x) => !!x).slice(0, 8);
  return d;
}
function activeSet(d) {
  return d.sets.find((s) => s.id === d.activeSetId) ?? d.sets[0];
}
function hasAnyValue(p) {
  return Object.values(p).some((v) => v !== void 0 && v !== null && v !== "");
}
function isElementCustomized(e) {
  return hasAnyValue(e.light) || e.separate && hasAnyValue(e.dark);
}
function clone(v) {
  return JSON.parse(JSON.stringify(v));
}
function exportSetJson(s) {
  return JSON.stringify({ format: "doc-style-set", version: SCHEMA_VERSION, name: s.name, elements: s.elements, options: s.options }, null, 2);
}
function importSetJson(text) {
  let raw;
  try {
    raw = JSON.parse(text);
  } catch {
    throw new Error("\u4E0D\u662F\u6709\u6548\u7684 JSON \u6587\u4EF6");
  }
  if (!isObj(raw) || raw.format !== "doc-style-set" && !isObj(raw.elements)) throw new Error("\u6587\u4EF6\u91CC\u6CA1\u6709\u627E\u5230\u6837\u5F0F\u96C6\u6570\u636E");
  const { id: _ignore, ...rest } = raw;
  const s = cleanStyleSet(rest, typeof raw.name === "string" ? raw.name : "\u5BFC\u5165\u7684\u6837\u5F0F");
  return s;
}

// src/store.ts
var MAX_HISTORY = 50;
var COALESCE_MS = 700;
var Store = class {
  constructor(data) {
    this.undoStack = [];
    this.redoStack = [];
    this.listeners = /* @__PURE__ */ new Set();
    this.lastKey = null;
    this.lastTime = 0;
    this.data = data;
  }
  get state() {
    return this.data;
  }
  subscribe(fn) {
    this.listeners.add(fn);
    return () => this.listeners.delete(fn);
  }
  emit(info) {
    for (const fn of Array.from(this.listeners)) {
      try {
        fn(info);
      } catch (e) {
        console.error("[\u7248\u5FC3] \u5237\u65B0\u5931\u8D25", e);
      }
    }
  }
  /**
   * 修改数据。
   * @param coalesceKey 相同 key 在短时间内的连续修改（如拖动滑块）合并为一步撤销
   */
  update(label, fn, opts = {}) {
    const undoable = opts.undoable ?? true;
    const now = Date.now();
    if (undoable) {
      const merge = opts.coalesceKey && opts.coalesceKey === this.lastKey && now - this.lastTime < COALESCE_MS;
      if (!merge) {
        this.undoStack.push({ snapshot: JSON.stringify(this.data), label });
        if (this.undoStack.length > MAX_HISTORY) this.undoStack.shift();
      }
      this.redoStack = [];
      this.lastKey = opts.coalesceKey ?? null;
      this.lastTime = now;
    }
    fn(this.data);
    this.emit({ label, styleChanged: opts.styleChanged ?? true });
  }
  canUndo() {
    return this.undoStack.length > 0;
  }
  canRedo() {
    return this.redoStack.length > 0;
  }
  undo() {
    const prev = this.undoStack.pop();
    if (!prev) return null;
    this.redoStack.push({ snapshot: JSON.stringify(this.data), label: prev.label });
    this.restore(prev.snapshot);
    this.lastKey = null;
    this.emit({ label: prev.label, styleChanged: true, fromHistory: true });
    return prev.label;
  }
  redo() {
    const next = this.redoStack.pop();
    if (!next) return null;
    this.undoStack.push({ snapshot: JSON.stringify(this.data), label: next.label });
    this.restore(next.snapshot);
    this.lastKey = null;
    this.emit({ label: next.label, styleChanged: true, fromHistory: true });
    return next.label;
  }
  /** 撤销时保留不属于"样式"的状态（引导是否看过、字体缓存等） */
  restore(snapshot) {
    const restored = JSON.parse(snapshot);
    restored.onboarded = this.data.onboarded;
    restored.firstChangeTipShown = this.data.firstChangeTipShown;
    restored.fontFaces = this.data.fontFaces;
    restored.recentFonts = this.data.recentFonts;
    this.data = restored;
  }
  snapshot() {
    return clone(this.data);
  }
};

// src/templates.ts
var GONGWEN_BODY = { fontFamilyCJK: "\u4EFF\u5B8B_GB2312", fontSize: 16, fontWeight: "400", lineHeightPt: 28, firstLineIndent: 2, spaceBefore: 0, spaceAfter: 0 };
var TEMPLATES = [
  {
    id: "gongwen",
    name: "\u56FD\u6807\u516C\u6587",
    desc: "\u53C2\u7167 GB/T 9704\uFF1A\u6587\u7AE0\u6807\u9898\u4E0E\u6807\u9898 1 \u4E8C\u53F7\u5C0F\u6807\u5B8B\u5C45\u4E2D\uFF0C\u6B63\u6587\u4E09\u53F7\u4EFF\u5B8B\uFF0C\u5C42\u7EA7\u6807\u9898\u9ED1\u4F53 / \u6977\u4F53 / \u4EFF\u5B8B\u52A0\u7C97\uFF0C\u884C\u8DDD 28 \u78C5\uFF0C\u6BCF\u884C\u7EA6 28 \u5B57\uFF0C\u6807\u9898\u81EA\u52A8\u7F16\u53F7\uFF08\u4E00\u3001\uFF08\u4E00\uFF091.\uFF081\uFF09\uFF09\u3002",
    elements: {
      global: { fontFamilyCJK: "\u4EFF\u5B8B_GB2312", fontFamilyLatin: "Times New Roman" },
      title: { fontFamilyCJK: "\u65B9\u6B63\u5C0F\u6807\u5B8B\u7B80\u4F53", fontSize: 22, fontWeight: "400", textAlign: "center", lineHeightPt: 36, spaceBefore: 0, spaceAfter: 1 },
      h1: { fontFamilyCJK: "\u65B9\u6B63\u5C0F\u6807\u5B8B\u7B80\u4F53", fontSize: 22, fontWeight: "400", textAlign: "center", lineHeightPt: 36, spaceBefore: 0, spaceAfter: 1 },
      h2: { fontFamilyCJK: "\u9ED1\u4F53", fontSize: 16, fontWeight: "400", textAlign: "left", lineHeightPt: 28, firstLineIndent: 2, spaceBefore: 0, spaceAfter: 0 },
      h3: { fontFamilyCJK: "\u6977\u4F53_GB2312", fontSize: 16, fontWeight: "400", textAlign: "left", lineHeightPt: 28, firstLineIndent: 2, spaceBefore: 0, spaceAfter: 0 },
      h4: { fontFamilyCJK: "\u4EFF\u5B8B_GB2312", fontSize: 16, fontWeight: "700", textAlign: "left", lineHeightPt: 28, firstLineIndent: 2, spaceBefore: 0, spaceAfter: 0 },
      h5: { fontFamilyCJK: "\u4EFF\u5B8B_GB2312", fontSize: 16, fontWeight: "400", textAlign: "left", lineHeightPt: 28, firstLineIndent: 2, spaceBefore: 0, spaceAfter: 0 },
      h6: { fontFamilyCJK: "\u4EFF\u5B8B_GB2312", fontSize: 16, fontWeight: "400", textAlign: "left", lineHeightPt: 28, firstLineIndent: 2, spaceBefore: 0, spaceAfter: 0 },
      p: { ...GONGWEN_BODY, textAlign: "justify" },
      blockquote: { fontFamilyCJK: "\u6977\u4F53_GB2312", fontSize: 16, lineHeightPt: 28 },
      table: { fontSize: 14, lineHeight: 1.5 }
    },
    options: { numbering: { style: "gongwen", startLevel: 2 }, contentWidth: 28, cjkPunctuation: true, h1InlineTitle: false }
  },
  {
    id: "thesis",
    name: "\u5B66\u672F\u8BBA\u6587",
    desc: "\u5E38\u89C1\u5B66\u4F4D\u8BBA\u6587\u683C\u5F0F\uFF1A\u6587\u7AE0\u6807\u9898\u9ED1\u4F53\u5C0F\u4E8C\u5C45\u4E2D\uFF0C\u6B63\u6587\u5B8B\u4F53\u5C0F\u56DB\u3001\u82F1\u6587 Times New Roman\u30011.5 \u500D\u884C\u8DDD\u3001\u9996\u884C\u7F29\u8FDB 2 \u5B57\u7B26\uFF1B\u7AE0\u8282\u6807\u9898\u9ED1\u4F53\uFF0C\u6309 1 / 1.1 / 1.1.1 \u81EA\u52A8\u7F16\u53F7\uFF08\u4ECE\u6807\u9898 1 \u5F00\u59CB\uFF09\u3002",
    elements: {
      global: { fontFamilyCJK: "\u5B8B\u4F53", fontFamilyLatin: "Times New Roman" },
      title: { fontFamilyCJK: "\u9ED1\u4F53", fontSize: 18, fontWeight: "400", textAlign: "center", lineHeight: 1.5, spaceBefore: 0, spaceAfter: 1 },
      h1: { fontFamilyCJK: "\u9ED1\u4F53", fontSize: 16, fontWeight: "400", textAlign: "center", lineHeight: 1.5, spaceBefore: 1, spaceAfter: 1 },
      h2: { fontFamilyCJK: "\u9ED1\u4F53", fontSize: 14, fontWeight: "400", textAlign: "left", lineHeight: 1.5, spaceBefore: 0.5, spaceAfter: 0.5 },
      h3: { fontFamilyCJK: "\u9ED1\u4F53", fontSize: 12, fontWeight: "400", textAlign: "left", lineHeight: 1.5, spaceBefore: 0.5, spaceAfter: 0.5 },
      h4: { fontFamilyCJK: "\u9ED1\u4F53", fontSize: 12, fontWeight: "400", lineHeight: 1.5 },
      h5: { fontFamilyCJK: "\u9ED1\u4F53", fontSize: 12, fontWeight: "400", lineHeight: 1.5 },
      h6: { fontFamilyCJK: "\u9ED1\u4F53", fontSize: 12, fontWeight: "400", lineHeight: 1.5 },
      p: { fontSize: 12, lineHeight: 1.5, firstLineIndent: 2, textAlign: "justify", spaceBefore: 0, spaceAfter: 0 },
      blockquote: { fontFamilyCJK: "\u6977\u4F53", fontSize: 12 },
      table: { fontSize: 10.5, lineHeight: 1.25 }
    },
    options: { numbering: { style: "thesis", startLevel: 1 }, cjkPunctuation: true, h1InlineTitle: false }
  },
  {
    id: "reading",
    name: "\u8212\u9002\u9605\u8BFB",
    desc: "\u9002\u5408\u957F\u6587\u4E0E\u8BFB\u4E66\u7B14\u8BB0\uFF1A\u6B63\u6587\u971E\u9E5C\u6587\u6977\u30011.8 \u500D\u884C\u8DDD\u3001\u7565\u5BBD\u7684\u5B57\u95F4\u8DDD\uFF0C\u6807\u9898\u601D\u6E90\u5B8B\u4F53\uFF0C\u6BCF\u884C\u7EA6 36 \u5B57\uFF1B\u989C\u8272\u8DDF\u968F\u4E3B\u9898\uFF0C\u660E\u6697\u6A21\u5F0F\u90FD\u6E05\u6670\u3002",
    elements: {
      global: { fontFamilyCJK: "\u971E\u9E5C\u6587\u6977", lineHeight: 1.8, letterSpacing: 0.02 },
      title: { fontFamilyCJK: "\u601D\u6E90\u5B8B\u4F53", fontWeight: "700" },
      h1: { fontFamilyCJK: "\u601D\u6E90\u5B8B\u4F53", fontWeight: "700", spaceBefore: 1, spaceAfter: 0.5 },
      h2: { fontFamilyCJK: "\u601D\u6E90\u5B8B\u4F53", fontWeight: "700", spaceBefore: 1, spaceAfter: 0.5 },
      h3: { fontFamilyCJK: "\u601D\u6E90\u5B8B\u4F53", fontWeight: "700", spaceBefore: 0.5, spaceAfter: 0.25 },
      h4: { fontFamilyCJK: "\u601D\u6E90\u5B8B\u4F53", fontWeight: "700" },
      h5: { fontFamilyCJK: "\u601D\u6E90\u5B8B\u4F53", fontWeight: "700" },
      h6: { fontFamilyCJK: "\u601D\u6E90\u5B8B\u4F53", fontWeight: "700" },
      p: { textAlign: "justify", spaceBefore: 0, spaceAfter: 0.5 },
      blockquote: { color: "var(--text-muted)" }
    },
    options: { contentWidth: 36, cjkPunctuation: true }
  }
];
function templateElements(t) {
  const els = emptyElements();
  for (const [k, p] of Object.entries(t.elements)) els[k] = { separate: false, light: { ...p }, dark: {} };
  return els;
}
function templateOptions(t) {
  const o = defaultOptions();
  return { ...o, ...t.options, numbering: { ...o.numbering, ...t.options.numbering ?? {} } };
}
function templateFonts(t) {
  const s = /* @__PURE__ */ new Set();
  for (const p of Object.values(t.elements)) {
    if (p?.fontFamilyCJK) s.add(p.fontFamilyCJK);
    if (p?.fontFamilyLatin) s.add(p.fontFamilyLatin);
  }
  return Array.from(s);
}
function replaceFonts(set, map) {
  for (const e of Object.values(set.elements)) {
    for (const p of [e.light, e.dark]) {
      if (p.fontFamilyCJK && map[p.fontFamilyCJK]) p.fontFamilyCJK = map[p.fontFamilyCJK];
      if (p.fontFamilyLatin && map[p.fontFamilyLatin]) p.fontFamilyLatin = map[p.fontFamilyLatin];
    }
  }
}

// src/ui/editor.ts
var import_obsidian6 = require("obsidian");

// src/ui/controls.ts
var import_obsidian4 = require("obsidian");

// src/ui/modals.ts
var import_obsidian3 = require("obsidian");

// src/ui/fields.ts
var FIELDS = {
  fontFamilyCJK: { key: "fontFamilyCJK", label: "\u4E2D\u6587\u5B57\u4F53", type: "font", group: "\u5B57\u4F53", fontKind: "cjk", help: "\u53EA\u4F5C\u7528\u4E8E\u6C49\u5B57\u548C\u4E2D\u6587\u6807\u70B9\uFF1B\u82F1\u6587\u548C\u6570\u5B57\u7531\u300C\u82F1\u6587\u5B57\u4F53\u300D\u8D1F\u8D23\uFF0C\u4E24\u8005\u81EA\u52A8\u62FC\u5728\u4E00\u8D77\u3002" },
  fontFamilyLatin: { key: "fontFamilyLatin", label: "\u82F1\u6587\u5B57\u4F53", type: "font", group: "\u5B57\u4F53", fontKind: "latin", help: "\u53EA\u4F5C\u7528\u4E8E\u82F1\u6587\u5B57\u6BCD\u548C\u6570\u5B57\u3002\u4E0D\u8BBE\u7F6E\u65F6\uFF0C\u82F1\u6587\u8DDF\u968F\u4E2D\u6587\u5B57\u4F53\u6216\u4E3B\u9898\u3002" },
  fontSize: { key: "fontSize", label: "\u5B57\u53F7", type: "cnsize", group: "\u5B57\u4F53", help: "\u548C Word \u4E00\u6837\uFF0C\u53EF\u4EE5\u9009\u300C\u4E09\u53F7\u300D\u300C\u5C0F\u56DB\u300D\u8FD9\u7C7B\u4E2D\u6587\u5B57\u53F7\uFF0C\u4E5F\u53EF\u4EE5\u76F4\u63A5\u586B\u78C5\u503C\u300212 \u78C5\uFF08\u5C0F\u56DB\uFF09\u7B49\u4E8E Obsidian \u8BBE\u7F6E\u91CC\u7684\u6B63\u6587\u5B57\u53F7\u3002" },
  fontWeight: { key: "fontWeight", label: "\u52A0\u7C97", type: "switch", group: "\u5B57\u4F53", on: "700", off: "400", help: "\u5927\u591A\u6570\u4E2D\u6587\u5B57\u4F53\u53EA\u6709\u5E38\u89C4\u548C\u52A0\u7C97\u4E24\u6863\uFF0C\u6240\u4EE5\u8FD9\u91CC\u53EA\u7ED9\u4E00\u4E2A\u5F00\u5173\u3002" },
  fontStyle: { key: "fontStyle", label: "\u503E\u659C", type: "switch", group: "\u5B57\u4F53", on: "italic", off: "normal", help: "\u4E2D\u6587\u5B57\u4F53\u901A\u5E38\u6CA1\u6709\u771F\u6B63\u7684\u659C\u4F53\uFF0C\u6253\u5F00\u540E\u662F\u7535\u8111\u7B97\u51FA\u6765\u7684\u503E\u659C\u6548\u679C\u3002" },
  color: { key: "color", label: "\u6587\u5B57\u989C\u8272", type: "color", group: "\u989C\u8272", help: "\u53EF\u4EE5\u4ECE\u9884\u8BBE\u8272\u677F\u9009\uFF0C\u4E5F\u53EF\u4EE5\u586B\u8272\u53F7\u3002\u9009\u300C\u4E3B\u9898\u8272\u300D\u65F6\uFF0C\u6362\u4E3B\u9898\u540E\u989C\u8272\u4F1A\u8DDF\u7740\u53D8\u3002" },
  boldColor: { key: "boldColor", label: "\u52A0\u7C97\u6587\u5B57", type: "color", group: "\u989C\u8272", help: "\u6B63\u6587\u91CC **\u52A0\u7C97** \u6587\u5B57\u7684\u989C\u8272\u3002" },
  linkColor: { key: "linkColor", label: "\u94FE\u63A5", type: "color", group: "\u989C\u8272", help: "\u5185\u90E8\u94FE\u63A5\u548C\u7F51\u9875\u94FE\u63A5\u7684\u989C\u8272\u3002" },
  textAlign: { key: "textAlign", label: "\u5BF9\u9F50", type: "align", group: "\u6BB5\u843D", help: "\u300C\u4E24\u7AEF\u300D\u5373 Word \u7684\u4E24\u7AEF\u5BF9\u9F50\uFF0C\u4E2D\u6587\u6B63\u6587\u63A8\u8350\u4F7F\u7528\u3002" },
  lineHeight: { key: "lineHeight", label: "\u884C\u8DDD", type: "lineheight", group: "\u6BB5\u843D", help: "\u300C\u500D\u6570\u300D\u540C Word \u7684\u591A\u500D\u884C\u8DDD\uFF1B\u300C\u56FA\u5B9A\u503C\u300D\u540C Word \u7684\u56FA\u5B9A\u503C\uFF08\u78C5\uFF09\uFF0C\u516C\u6587\u5E38\u7528 28 \u78C5\u3002" },
  spaceBefore: { key: "spaceBefore", label: "\u6BB5\u524D", type: "range", group: "\u6BB5\u843D", min: 0, max: 3, step: 0.25, unit: "\u884C", help: "\u540C Word \u7684\u6BB5\u524D\u95F4\u8DDD\uFF0C\u4EE5\u884C\u4E3A\u5355\u4F4D\u3002" },
  spaceAfter: { key: "spaceAfter", label: "\u6BB5\u540E", type: "range", group: "\u6BB5\u843D", min: 0, max: 3, step: 0.25, unit: "\u884C", help: "\u540C Word \u7684\u6BB5\u540E\u95F4\u8DDD\uFF0C\u4EE5\u884C\u4E3A\u5355\u4F4D\u3002" },
  firstLineIndent: { key: "firstLineIndent", label: "\u9996\u884C\u7F29\u8FDB", type: "indent", group: "\u6BB5\u843D", min: 0, max: 4, step: 0.5, unit: "\u5B57\u7B26", help: "\u540C Word \u7684\u9996\u884C\u7F29\u8FDB\u3002\u6BB5\u843D\u4E2D\u95F4\u624B\u52A8\u6362\u884C\u540E\u7684\u90A3\u4E00\u884C\u4E5F\u4F1A\u5BF9\u9F50\u3002" },
  letterSpacing: { key: "letterSpacing", label: "\u5B57\u95F4\u8DDD", type: "range", group: "\u6BB5\u843D", min: 0, max: 20, step: 1, unit: "%", scale: 100, help: "\u5728\u6BCF\u4E2A\u5B57\u4E4B\u95F4\u989D\u5916\u52A0\u5BBD\u7684\u8DDD\u79BB\uFF0C\u6309\u4E00\u4E2A\u5B57\u5BBD\u7684\u767E\u5206\u6BD4\u8BA1\u7B97\u3002" }
};
var FIELD_LABELS = Object.fromEntries(Object.entries(FIELDS).map(([k, f]) => [k, f.label]));
function fieldFor(element, key) {
  const f = FIELDS[key];
  if (element === "code" && key === "fontFamilyLatin") return { ...f, label: "\u7B49\u5BBD\u5B57\u4F53", help: "\u4EE3\u7801\u91CC\u7684\u82F1\u6587\u3001\u6570\u5B57\u548C\u7B26\u53F7\u7528\u7684\u5B57\u4F53\uFF0C\u5EFA\u8BAE\u9009\u7B49\u5BBD\u5B57\u4F53\uFF08\u5982 Consolas\u3001JetBrains Mono\uFF09\u3002" };
  if (element === "code" && key === "fontFamilyCJK") return { ...f, help: "\u4EE3\u7801\u6CE8\u91CA\u91CC\u7684\u4E2D\u6587\u7528\u7684\u5B57\u4F53\u3002" };
  if (element === "code" && key === "fontSize") return { ...f, help: "\u53EA\u4F5C\u7528\u4E8E\u4EE3\u7801\u5757\uFF0C\u884C\u5185\u4EE3\u7801\u8DDF\u968F\u6240\u5728\u6BB5\u843D\u3002" };
  if (isHeading(element) && key === "firstLineIndent") return { ...f, help: "\u516C\u6587\u7684\u5C42\u7EA7\u6807\u9898\u9700\u8981\u7F29\u8FDB 2 \u5B57\u7B26\uFF1B\u4E00\u822C\u7B14\u8BB0\u4E0D\u7528\u8BBE\u7F6E\u3002" };
  return f;
}
function editingNote(element, key) {
  if ((key === "spaceBefore" || key === "spaceAfter") && !(isHeadingLike(element) || element === "p")) return "\u7F16\u8F91\u89C6\u56FE\u4E2D\u4E0D\u751F\u6548";
  return null;
}

// src/ui/modals.ts
var TextInputModal = class extends import_obsidian3.Modal {
  constructor(app, opts, done) {
    super(app);
    this.opts = opts;
    this.done = done;
    this.resolved = false;
    this.value = opts.value ?? "";
  }
  onOpen() {
    this.modalEl.addClass("doc-style-dialog");
    this.titleEl.setText(this.opts.title);
    if (this.opts.desc) this.contentEl.createEl("p", { text: this.opts.desc, cls: "doc-style-dialog-desc" });
    const input = new import_obsidian3.TextComponent(this.contentEl);
    input.inputEl.addClass("doc-style-dialog-input");
    input.setPlaceholder(this.opts.placeholder ?? "").setValue(this.value).onChange((v) => this.value = v);
    input.inputEl.addEventListener("keydown", (e) => {
      if (e.key === "Enter" && !e.isComposing) {
        e.preventDefault();
        this.finish(this.value.trim() || null);
      }
    });
    const row = this.contentEl.createDiv({ cls: "doc-style-dialog-buttons" });
    new import_obsidian3.ButtonComponent(row).setButtonText("\u53D6\u6D88").onClick(() => this.finish(null));
    new import_obsidian3.ButtonComponent(row).setButtonText(this.opts.cta ?? "\u786E\u5B9A").setCta().onClick(() => this.finish(this.value.trim() || null));
    window.setTimeout(() => input.inputEl.select(), 0);
  }
  finish(v) {
    this.resolved = true;
    this.done(v);
    this.close();
  }
  onClose() {
    if (!this.resolved) this.done(null);
    this.contentEl.empty();
  }
};
function promptText(app, opts) {
  return new Promise((res) => new TextInputModal(app, opts, res).open());
}
var ConfirmModal = class extends import_obsidian3.Modal {
  constructor(app, opts, done) {
    super(app);
    this.opts = opts;
    this.done = done;
    this.resolved = false;
  }
  onOpen() {
    this.modalEl.addClass("doc-style-dialog");
    this.titleEl.setText(this.opts.title);
    this.contentEl.createEl("p", { text: this.opts.message, cls: "doc-style-dialog-desc" });
    const row = this.contentEl.createDiv({ cls: "doc-style-dialog-buttons" });
    new import_obsidian3.ButtonComponent(row).setButtonText("\u53D6\u6D88").onClick(() => this.finish(false));
    const ok = new import_obsidian3.ButtonComponent(row).setButtonText(this.opts.cta ?? "\u786E\u5B9A").onClick(() => this.finish(true));
    if (this.opts.danger) ok.setClass("mod-warning");
    else ok.setCta();
  }
  finish(v) {
    this.resolved = true;
    this.done(v);
    this.close();
  }
  onClose() {
    if (!this.resolved) this.done(false);
    this.contentEl.empty();
  }
};
function confirmDialog(app, opts) {
  return new Promise((res) => new ConfirmModal(app, opts, res).open());
}
var CopyStyleModal = class extends import_obsidian3.Modal {
  constructor(app, source, done) {
    super(app);
    this.source = source;
    this.done = done;
    this.targets = /* @__PURE__ */ new Set();
    this.fields = /* @__PURE__ */ new Set();
    const def = getElement(source);
    const pool = HEADING_KEYS.includes(source) ? HEADING_KEYS : [];
    pool.filter((k) => k !== source).forEach((k) => this.targets.add(k));
    def.fields.filter((f) => f !== "fontSize").forEach((f) => this.fields.add(f));
  }
  onOpen() {
    this.modalEl.addClass("doc-style-dialog", "doc-style-copy-dialog");
    this.titleEl.setText(`\u590D\u5236\u300C${getElement(this.source).name}\u300D\u7684\u6837\u5F0F\u5230\u2026`);
    this.contentEl.createEl("p", { cls: "doc-style-dialog-desc", text: "\u660E\u8272\u3001\u6697\u8272\u8BBE\u7F6E\u5206\u522B\u590D\u5236\u3002\u76EE\u6807\u5143\u7D20\u6CA1\u6709\u7684\u5C5E\u6027\u4F1A\u81EA\u52A8\u8DF3\u8FC7\u3002" });
    const cols = this.contentEl.createDiv({ cls: "doc-style-copy-cols" });
    const left = cols.createDiv();
    left.createEl("h4", { text: "\u590D\u5236\u5230" });
    for (const e of ELEMENTS) {
      if (e.key === this.source || e.key === "inline") continue;
      this.checkbox(left, e.name, this.targets.has(e.key), (v) => v ? this.targets.add(e.key) : this.targets.delete(e.key));
    }
    const right = cols.createDiv();
    right.createEl("h4", { text: "\u590D\u5236\u54EA\u4E9B\u5C5E\u6027" });
    for (const f of getElement(this.source).fields) {
      this.checkbox(right, FIELD_LABELS[f] + (f === "fontSize" ? "\uFF08\u9ED8\u8BA4\u4E0D\u590D\u5236\uFF09" : ""), this.fields.has(f), (v) => v ? this.fields.add(f) : this.fields.delete(f));
    }
    const row = this.contentEl.createDiv({ cls: "doc-style-dialog-buttons" });
    new import_obsidian3.ButtonComponent(row).setButtonText("\u53D6\u6D88").onClick(() => this.close());
    new import_obsidian3.ButtonComponent(row).setButtonText("\u590D\u5236").setCta().onClick(() => {
      this.done({ targets: Array.from(this.targets), fields: Array.from(this.fields) });
      this.done = () => {
      };
      this.close();
    });
  }
  checkbox(parent, label, checked, on) {
    const l = parent.createEl("label", { cls: "doc-style-check" });
    const cb = l.createEl("input", { type: "checkbox" });
    cb.checked = checked;
    cb.addEventListener("change", () => on(cb.checked));
    l.createSpan({ text: label });
  }
  onClose() {
    this.done(null);
    this.contentEl.empty();
  }
};
var TemplateModal = class extends import_obsidian3.Modal {
  constructor(app, templates, done, opts = {}) {
    super(app);
    this.templates = templates;
    this.done = done;
    this.opts = opts;
    this.picked = null;
  }
  onOpen() {
    this.modalEl.addClass("doc-style-dialog", "doc-style-template-dialog");
    this.titleEl.setText(this.opts.title ?? "\u5957\u7528\u6A21\u677F");
    this.render();
  }
  render() {
    const c = this.contentEl;
    c.empty();
    if (!this.picked) {
      c.createEl("p", { cls: "doc-style-dialog-desc", text: "\u9009\u4E00\u4E2A\u8D77\u70B9\uFF0C\u4E4B\u540E\u53EF\u4EE5\u968F\u610F\u5FAE\u8C03\u3002\u5957\u7528\u540E\u53EF\u4EE5\u64A4\u9500\u3002" });
      const grid = c.createDiv({ cls: "doc-style-template-grid" });
      for (const t2 of this.templates) {
        const card = grid.createEl("button", { cls: "doc-style-template-card" });
        card.createDiv({ cls: "doc-style-template-name", text: t2.name });
        card.createDiv({ cls: "doc-style-template-desc", text: t2.desc });
        card.addEventListener("click", () => {
          this.picked = t2;
          this.render();
        });
      }
      return;
    }
    const t = this.picked;
    c.createEl("h4", { text: t.name });
    const missing = templateFonts(t).filter((f) => !isFontInstalled(f));
    const replacements = {};
    if (missing.length) {
      const box = c.createDiv({ cls: "doc-style-callout is-warn" });
      box.createDiv({ text: `\u672C\u673A\u7F3A\u5C11 ${missing.length} \u4E2A\u6A21\u677F\u5B57\u4F53\uFF0C\u672A\u5B89\u88C5\u7684\u5B57\u4F53\u4F1A\u56DE\u9000\u5230\u4E3B\u9898\u5B57\u4F53\uFF1A` });
      for (const f of missing) {
        const alt = (FONT_FALLBACKS[f] ?? []).find((a) => isFontInstalled(a));
        if (alt) replacements[f] = alt;
        box.createDiv({ cls: "doc-style-missing-row", text: alt ? `\xB7 ${f} \u2192 \u53EF\u7528\u66FF\u4EE3\uFF1A${alt}` : `\xB7 ${f}\uFF08\u6CA1\u6709\u627E\u5230\u53EF\u7528\u7684\u66FF\u4EE3\u5B57\u4F53\uFF09` });
      }
    } else {
      c.createDiv({ cls: "doc-style-callout is-ok", text: "\u6A21\u677F\u7528\u5230\u7684\u5B57\u4F53\u672C\u673A\u90FD\u5DF2\u5B89\u88C5\u3002" });
    }
    let useAlt = Object.keys(replacements).length > 0;
    if (useAlt) {
      new import_obsidian3.Setting(c).setName("\u7528\u66FF\u4EE3\u5B57\u4F53\u9876\u4E0A").setDesc("\u63A8\u8350\u5F00\u542F\u3002\u4EE5\u540E\u88C5\u597D\u539F\u5B57\u4F53\uFF0C\u53EF\u5728\u5B57\u4F53\u83DC\u5355\u91CC\u6362\u56DE\u3002").addToggle((tg) => tg.setValue(true).onChange((v) => useAlt = v));
    }
    const row = c.createDiv({ cls: "doc-style-dialog-buttons" });
    new import_obsidian3.ButtonComponent(row).setButtonText("\u8FD4\u56DE").onClick(() => {
      this.picked = null;
      this.render();
    });
    if (this.opts.allowNew !== false) {
      new import_obsidian3.ButtonComponent(row).setButtonText("\u53E6\u5B58\u4E3A\u65B0\u6837\u5F0F\u96C6").onClick(() => this.finish({ template: t, mode: "new", replacements: useAlt ? replacements : {} }));
    }
    new import_obsidian3.ButtonComponent(row).setButtonText("\u5957\u7528\u5230\u5F53\u524D\u6837\u5F0F\u96C6").setCta().onClick(() => this.finish({ template: t, mode: "apply", replacements: useAlt ? replacements : {} }));
  }
  finish(c) {
    this.done(c);
    this.done = () => {
    };
    this.close();
  }
  onClose() {
    this.done(null);
    this.contentEl.empty();
  }
};

// src/ui/popover.ts
var _Popover = class _Popover {
  constructor(cls, onClose) {
    this.el = document.body.createDiv({ cls: `doc-style-popover ${cls}` });
    this.onClose = onClose;
  }
  open(anchor) {
    if (_Popover.active && _Popover.active !== this) _Popover.active.close();
    _Popover.active = this;
    this.el.addClass("is-open");
    this.position(anchor);
  }
  position(anchor) {
    const r = anchor.getBoundingClientRect();
    const w = this.el.offsetWidth || 280;
    const h = this.el.offsetHeight || 300;
    let left = r.left;
    let top = r.bottom + 4;
    if (left + w > window.innerWidth - 8) left = Math.max(8, window.innerWidth - w - 8);
    if (top + h > window.innerHeight - 8 && r.top - h - 4 > 8) top = r.top - h - 4;
    this.el.style.setProperty("--ds-pop-left", `${Math.round(left)}px`);
    this.el.style.setProperty("--ds-pop-top", `${Math.round(top)}px`);
  }
  contains(node) {
    return !!node && this.el.contains(node);
  }
  close() {
    if (_Popover.active === this) _Popover.active = null;
    this.el.remove();
    this.onClose?.();
  }
};
/** 当前打开的浮层（同一时间只有一个） */
_Popover.active = null;
var Popover = _Popover;
function closeActivePopover(target) {
  const active = Popover.active;
  if (!active) return;
  if (target instanceof Node && (active.contains(target) || target.closest?.(".doc-style-popover-anchor.is-open-anchor"))) return;
  active.close();
}

// src/ui/controls.ts
function btn(parent, cls, text, icon) {
  const b = parent.createEl("button", { cls, attr: { type: "button" } });
  if (icon) (0, import_obsidian4.setIcon)(b, icon);
  if (text) b.createSpan({ text });
  return b;
}
function numInput(parent, min, max, step, cls = "doc-style-numinput") {
  const n = parent.createEl("input", { cls, type: "number" });
  n.min = String(min);
  n.max = String(max);
  n.step = String(step);
  return n;
}
function switchControl(parent, label, onToggle) {
  const wrap = parent.createEl("label", { cls: "doc-style-switch" });
  const input = wrap.createEl("input", { type: "checkbox", cls: "doc-style-switch-input" });
  input.setAttr("aria-label", label);
  wrap.createSpan({ cls: "doc-style-switch-track" });
  input.addEventListener("change", () => onToggle(input.checked));
  return { el: wrap, input };
}
function buildControl(def, ctx, onChange) {
  const root = createDiv({ cls: "doc-style-ctrl" });
  switch (def.type) {
    case "font":
      return fontControl(root, def, ctx, onChange);
    case "cnsize":
      return sizeControl(root, ctx, onChange);
    case "switch": {
      const sw = switchControl(root, def.label, (on) => onChange(on ? def.on : def.off));
      return { el: root, set: (v) => sw.input.checked = v === def.on };
    }
    case "color":
      return colorControl(root, ctx, onChange);
    case "align":
      return alignControl(root, ctx, onChange);
    case "lineheight":
      return lineHeightControl(root, ctx, onChange);
    case "range":
      return rangeControl(root, def, onChange);
    case "indent":
      return indentControl(root, def, onChange);
  }
}
function sizeControl(root, ctx, onChange) {
  const sel = root.createEl("select", { cls: "dropdown doc-style-select" });
  sel.createEl("option", { text: "\u81EA\u5B9A\u4E49", value: "" });
  for (const [name, pt] of CN_SIZES) sel.createEl("option", { text: `${name}\uFF08${pt} \u78C5\uFF09`, value: String(pt) });
  const num = numInput(root, 6, 72, 0.5);
  root.createSpan({ cls: "doc-style-unit", text: "\u78C5" });
  const sync = (pt) => {
    sel.value = cnSizeName(pt) ? String(pt) : "";
    num.value = String(pt);
    (0, import_obsidian4.setTooltip)(num, `\u7EA6 ${round(pt / 12 * ctx.basePx(), 1)} \u50CF\u7D20`);
  };
  sel.addEventListener("change", () => {
    if (!sel.value) return;
    const pt = Number(sel.value);
    sync(pt);
    onChange(pt);
  });
  num.addEventListener("change", () => {
    const pt = Number(num.value);
    if (!Number.isFinite(pt) || pt < 6 || pt > 72) {
      num.addClass("is-invalid");
      window.setTimeout(() => num.removeClass("is-invalid"), 1200);
      return;
    }
    sync(pt);
    onChange(pt);
  });
  return { el: root, set: (v) => typeof v === "number" && sync(v) };
}
function alignControl(root, ctx, onChange) {
  const opts = [
    ["left", "\u5DE6\u5BF9\u9F50", "align-left"],
    ["center", "\u5C45\u4E2D", "align-center"],
    ["right", "\u53F3\u5BF9\u9F50", "align-right"]
  ];
  if (!ctx.isHeading) opts.push(["justify", "\u4E24\u7AEF\u5BF9\u9F50", "align-justify"]);
  const seg = root.createDiv({ cls: "doc-style-seg", attr: { role: "radiogroup" } });
  const buttons = opts.map(([v, label, icon]) => {
    const b = btn(seg, "doc-style-seg-btn", void 0, icon);
    b.setAttr("aria-label", label);
    (0, import_obsidian4.setTooltip)(b, label);
    b.addEventListener("click", () => {
      set(v);
      onChange(v);
    });
    return [v, b];
  });
  const set = (v) => buttons.forEach(([k, b]) => b.toggleClass("is-active", k === v));
  return { el: root, set };
}
function rangeControl(root, def, onChange) {
  const scale = def.scale ?? 1;
  const range = root.createEl("input", { cls: "doc-style-range", type: "range" });
  range.min = String(def.min ?? 0);
  range.max = String(def.max ?? 1);
  range.step = String(def.step ?? 0.1);
  const num = numInput(root, def.min ?? 0, def.max ?? 1, def.step ?? 0.1);
  if (def.unit) root.createSpan({ cls: "doc-style-unit", text: def.unit });
  const emit = (shown) => onChange(round(shown / scale, 4));
  range.addEventListener("input", () => {
    num.value = range.value;
    emit(Number(range.value));
  });
  num.addEventListener("change", () => {
    const v = Number(num.value);
    if (!Number.isFinite(v)) return;
    const c = Math.min(def.max ?? v, Math.max(def.min ?? v, v));
    range.value = String(c);
    num.value = String(c);
    emit(c);
  });
  return {
    el: root,
    set: (v) => {
      if (typeof v !== "number") return;
      const shown = round(v * scale, 2);
      range.value = String(shown);
      num.value = String(shown);
    }
  };
}
function lineHeightControl(root, ctx, onChange) {
  let mode = "multiple";
  let multiple = 1.5;
  let fixed = 20;
  const seg = root.createDiv({ cls: "doc-style-seg is-text" });
  const bMul = btn(seg, "doc-style-seg-btn", "\u500D\u6570");
  const bFix = btn(seg, "doc-style-seg-btn", "\u56FA\u5B9A\u503C");
  const mulBox = root.createDiv({ cls: "doc-style-inline" });
  const range = mulBox.createEl("input", { cls: "doc-style-range", type: "range" });
  range.min = "1";
  range.max = "3";
  range.step = "0.05";
  const mulNum = numInput(mulBox, 1, 3, 0.05);
  mulBox.createSpan({ cls: "doc-style-unit", text: "\u500D" });
  const fixBox = root.createDiv({ cls: "doc-style-inline" });
  const fixNum = numInput(fixBox, 6, 72, 0.5);
  fixBox.createSpan({ cls: "doc-style-unit", text: "\u78C5" });
  const show = () => {
    bMul.toggleClass("is-active", mode === "multiple");
    bFix.toggleClass("is-active", mode === "fixed");
    mulBox.toggle(mode === "multiple");
    fixBox.toggle(mode === "fixed");
    range.value = String(multiple);
    mulNum.value = String(multiple);
    fixNum.value = String(fixed);
  };
  bMul.addEventListener("click", () => {
    if (mode === "multiple") return;
    mode = "multiple";
    multiple = round(Math.min(3, Math.max(1, fixed / ctx.fontSizePt())), 2);
    show();
    onChange({ lineHeight: multiple });
  });
  bFix.addEventListener("click", () => {
    if (mode === "fixed") return;
    mode = "fixed";
    fixed = round(multiple * ctx.fontSizePt(), 1);
    show();
    onChange({ lineHeightPt: fixed });
  });
  range.addEventListener("input", () => {
    multiple = Number(range.value);
    mulNum.value = range.value;
    onChange({ lineHeight: multiple });
  });
  mulNum.addEventListener("change", () => {
    const v = Number(mulNum.value);
    if (!Number.isFinite(v)) return;
    multiple = Math.min(3, Math.max(1, v));
    show();
    onChange({ lineHeight: multiple });
  });
  fixNum.addEventListener("change", () => {
    const v = Number(fixNum.value);
    if (!Number.isFinite(v)) return;
    fixed = Math.min(72, Math.max(6, v));
    show();
    onChange({ lineHeightPt: fixed });
  });
  show();
  return {
    el: root,
    set: (v) => {
      const o = v ?? {};
      if (typeof o.lineHeightPt === "number") {
        mode = "fixed";
        fixed = o.lineHeightPt;
        multiple = round(Math.min(3, Math.max(1, fixed / ctx.fontSizePt())), 2);
      } else if (typeof o.lineHeight === "number") {
        mode = "multiple";
        multiple = o.lineHeight;
        fixed = round(multiple * ctx.fontSizePt(), 1);
      }
      show();
    }
  };
}
function indentControl(root, def, onChange) {
  let value = 2;
  const sw = switchControl(root, def.label, (on) => {
    box.toggle(on);
    if (on) {
      if (!value) value = 2;
      num.value = String(value);
      onChange(value);
    } else onChange(0);
  });
  const box = root.createDiv({ cls: "doc-style-inline" });
  const num = numInput(box, def.min ?? 0, def.max ?? 4, def.step ?? 0.5);
  box.createSpan({ cls: "doc-style-unit", text: def.unit ?? "" });
  num.addEventListener("change", () => {
    const v = Number(num.value);
    if (!Number.isFinite(v) || v <= 0) return;
    value = Math.min(def.max ?? 4, v);
    num.value = String(value);
    onChange(value);
  });
  return {
    el: root,
    set: (v) => {
      const n = typeof v === "number" ? v : 0;
      sw.input.checked = n > 0;
      box.toggle(n > 0);
      if (n > 0) value = n;
      num.value = String(value);
    }
  };
}
function colorLabel(v) {
  return THEME_COLORS.find((t) => t.value === v)?.name ?? v;
}
function colorControl(root, ctx, onChange) {
  let current = "";
  const swatch = root.createEl("label", { cls: "doc-style-color-swatch" });
  const picker = swatch.createEl("input", { type: "color" });
  picker.setAttr("aria-label", "\u53D6\u8272\u5668");
  const hex = root.createEl("input", { cls: "doc-style-color-hex", type: "text" });
  hex.setAttr("aria-label", "\u8272\u53F7");
  const presetBtn = btn(root, "doc-style-btn is-small doc-style-popover-anchor", "\u8272\u677F", "palette");
  const show = (v) => {
    current = v;
    swatch.style.setProperty("--ds-swatch", v || "transparent");
    hex.value = colorLabel(v);
    if (/^#[0-9A-F]{6}$/i.test(v)) picker.value = v.toLowerCase();
  };
  const commit = (v) => {
    show(v);
    onChange(v);
  };
  picker.addEventListener("input", () => commit(picker.value.toUpperCase()));
  hex.addEventListener("change", () => {
    const t = hex.value.trim();
    const theme = THEME_COLORS.find((c2) => c2.name === t);
    const c = theme ? theme.value : cleanColor(t.startsWith("#") || /^(rgb|hsl|var)/i.test(t) ? t : "#" + t);
    if (!c) {
      hex.addClass("is-invalid");
      hex.value = colorLabel(current);
      window.setTimeout(() => hex.removeClass("is-invalid"), 1200);
      return;
    }
    commit(c);
  });
  presetBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    if (presetBtn.hasClass("is-open-anchor")) {
      pop?.close();
      return;
    }
    pop = new Popover("doc-style-palette", () => presetBtn.removeClass("is-open-anchor"));
    const bg = ctx.background();
    const themeRow = pop.el.createDiv({ cls: "doc-style-palette-row" });
    themeRow.createDiv({ cls: "doc-style-palette-name", text: "\u4E3B\u9898\u8272\uFF08\u968F\u4E3B\u9898\u53D8\u5316\uFF09" });
    const tr = themeRow.createDiv({ cls: "doc-style-palette-tones" });
    for (const t of THEME_COLORS) {
      const chip = btn(tr, "doc-style-palette-chip is-theme");
      chip.createSpan({ cls: "doc-style-palette-dot" }).style.setProperty("--ds-swatch", t.value);
      chip.createSpan({ text: t.name });
      chip.addEventListener("click", () => {
        commit(t.value);
        pop?.close();
      });
    }
    for (const g of PALETTE) {
      const row = pop.el.createDiv({ cls: "doc-style-palette-row" });
      row.createDiv({ cls: "doc-style-palette-name", text: g.name });
      const tones = row.createDiv({ cls: "doc-style-palette-tones" });
      for (const t of g.tones) {
        const ratio = contrastRatio(t.hex, bg);
        const tooLow = ctx.minContrast > 0 && ratio !== null && ratio < ctx.minContrast;
        const chip = btn(tones, "doc-style-palette-chip" + (tooLow ? " is-disabled" : ""));
        chip.createSpan({ cls: "doc-style-palette-dot" }).style.setProperty("--ds-swatch", t.hex);
        chip.createSpan({ text: t.name });
        const tip = `${t.name} ${t.hex}` + (ratio !== null ? ` \xB7 \u5BF9\u6BD4\u5EA6 ${ratio.toFixed(1)}:1` : "") + (tooLow ? `\uFF08\u4F4E\u4E8E ${ctx.minContrast}:1\uFF0C\u5728\u5F53\u524D\u80CC\u666F\u4E0A\u770B\u4E0D\u6E05\uFF09` : "");
        (0, import_obsidian4.setTooltip)(chip, tip);
        if (tooLow) {
          chip.setAttr("aria-disabled", "true");
          continue;
        }
        chip.addEventListener("click", () => {
          commit(t.hex);
          pop?.close();
        });
      }
    }
    pop.el.createDiv({ cls: "doc-style-palette-foot", text: "\u7070\u8272\u7684\u989C\u8272\u4E0E\u5F53\u524D\u80CC\u666F\u5BF9\u6BD4\u5EA6\u4E0D\u8DB3\uFF0C\u4E0D\u80FD\u76F4\u63A5\u7528\u4F5C\u6587\u5B57\u989C\u8272\u3002" });
    presetBtn.addClass("is-open-anchor");
    pop.open(presetBtn);
  });
  let pop = null;
  return { el: root, set: (v) => typeof v === "string" && show(normalizeHex(v)) };
}
var CHUNK = 60;
function fontControl(root, def, ctx, onChange) {
  let current = "";
  const kind = def.fontKind ?? "latin";
  const button = btn(root, "doc-style-font-btn doc-style-popover-anchor");
  const label = button.createSpan({ cls: "doc-style-font-label" });
  const missingTag = button.createSpan({ cls: "doc-style-tag is-warn", text: "\u672A\u5B89\u88C5" });
  missingTag.hide();
  const caret = button.createSpan({ cls: "doc-style-font-caret" });
  (0, import_obsidian4.setIcon)(caret, "chevron-down");
  const show = (v, hint) => {
    current = v;
    label.setText(v ? displayFontName(v) : hint ? `\u8DDF\u968F\u4E3B\u9898 \xB7 ${displayFontName(hint)}` : "\u8DDF\u968F\u4E3B\u9898");
    label.style.setProperty("--ds-font", v ? `"${v}"` : hint ? `"${hint}"` : "inherit");
    const missing = !!v && !isFontInstalled(v);
    missingTag.toggle(missing);
    (0, import_obsidian4.setTooltip)(button, missing ? `\u672C\u673A\u6CA1\u6709\u5B89\u88C5\u300C${v}\u300D\uFF0C\u4F1A\u56DE\u9000\u5230\u4E3B\u9898\u5B57\u4F53` : v || "\u8DDF\u968F\u4E3B\u9898");
  };
  const pick = (name) => {
    show(name);
    onChange(name);
  };
  let pop = null;
  button.addEventListener("click", (e) => {
    e.stopPropagation();
    if (button.hasClass("is-open-anchor")) {
      pop?.close();
      return;
    }
    pop = new Popover("doc-style-font-menu", () => button.removeClass("is-open-anchor"));
    button.addClass("is-open-anchor");
    buildFontMenu(pop, kind, current, ctx, (n) => {
      pick(n);
      pop?.close();
    });
    pop.open(button);
    void loadFonts().then(() => {
      if (pop && document.body.contains(pop.el)) {
        pop.el.empty();
        buildFontMenu(pop, kind, current, ctx, (n) => {
          pick(n);
          pop?.close();
        });
        pop.position(button);
      }
    });
  });
  return { el: root, set: (v, hint) => show(typeof v === "string" ? v : "", hint) };
}
function fontItem(parent, name, current, onPick, extra) {
  const item = parent.createEl("button", { cls: "doc-style-font-item", attr: { type: "button" } });
  const n = item.createSpan({ cls: "doc-style-font-item-name", text: displayFontName(name) });
  n.style.setProperty("--ds-font", `"${name}"`);
  const sample = item.createSpan({ cls: "doc-style-font-sample", text: "\u6C38\u8FDC Aa 123" });
  sample.style.setProperty("--ds-font", `"${name}"`);
  if (name === current) item.createSpan({ cls: "doc-style-tag", text: "\u5F53\u524D" });
  if (extra) item.createSpan({ cls: "doc-style-tag", text: extra });
  item.addEventListener("click", () => onPick(name));
}
function buildFontMenu(pop, kind, current, ctx, onPick) {
  const el = pop.el;
  const search = el.createEl("input", { cls: "doc-style-font-search", type: "search", attr: { placeholder: "\u641C\u7D22\u5B57\u4F53\u2026" } });
  let showAll = kind === "latin";
  const toggleRow = el.createDiv({ cls: "doc-style-font-toggle" });
  const list = el.createDiv({ cls: "doc-style-font-list" });
  if (kind === "cjk") {
    const cb = toggleRow.createEl("label", { cls: "doc-style-check" });
    const input = cb.createEl("input", { type: "checkbox" });
    cb.createSpan({ text: "\u4E5F\u663E\u793A\u82F1\u6587\u5B57\u4F53" });
    input.addEventListener("change", () => {
      showAll = input.checked;
      render();
    });
  }
  const render = () => {
    list.empty();
    const q = search.value.trim().toLowerCase();
    const loaded = fontsLoaded();
    const all = cachedFonts();
    const matches = (name) => !q || name.toLowerCase().includes(q) || displayFontName(name).toLowerCase().includes(q);
    if (current && !isFontInstalled(current)) {
      const alts = (FONT_FALLBACKS[current] ?? []).filter(isFontInstalled);
      if (alts.length) {
        list.createDiv({ cls: "doc-style-font-section is-warn", text: `\u300C${current}\u300D\u672A\u5B89\u88C5\uFF0C\u53EF\u7528\u66FF\u4EE3` });
        alts.forEach((a) => fontItem(list, a, current, onPick, "\u66FF\u4EE3"));
      }
    }
    const recent = ctx.recentFonts().filter(matches).filter((n) => showAll || (kind === "cjk" ? looksCJKFont(n) : true));
    if (recent.length && !q) {
      list.createDiv({ cls: "doc-style-font-section", text: "\u6700\u8FD1\u4F7F\u7528" });
      recent.forEach((n) => fontItem(list, n, current, onPick));
    }
    let names;
    if (loaded && all.length) {
      names = all.filter((f) => showAll || (kind === "cjk" ? f.cjk : true)).map((f) => f.family).filter(matches);
      if (kind === "latin") names.sort((a, b) => Number(looksCJKFont(a)) - Number(looksCJKFont(b)));
      list.createDiv({ cls: "doc-style-font-section", text: q ? `\u5339\u914D ${names.length} \u4E2A` : `\u672C\u673A\u5B57\u4F53 ${names.length} \u4E2A` });
    } else {
      names = (kind === "cjk" ? CJK_FONT_SUGGESTIONS : ["Times New Roman", "Georgia", "Arial", "Segoe UI", "Helvetica Neue", "Inter", "Consolas", "JetBrains Mono"]).filter(matches);
      list.createDiv({ cls: "doc-style-font-section" + (loaded ? " is-warn" : ""), text: loaded ? "\u6CA1\u80FD\u8BFB\u53D6\u672C\u673A\u5B57\u4F53\u5217\u8868\uFF0C\u4EE5\u4E0B\u4E3A\u5E38\u7528\u5B57\u4F53\uFF08\u7070\u8272\u4E3A\u672A\u5B89\u88C5\uFF09" : "\u6B63\u5728\u8BFB\u53D6\u672C\u673A\u5B57\u4F53\u2026" });
    }
    let shown = 0;
    const more = () => {
      const slice = names.slice(shown, shown + CHUNK);
      slice.forEach((n) => {
        fontItem(list, n, current, onPick);
        if (!loaded || !all.length) {
          const last = list.lastElementChild;
          if (last && !isFontInstalled(n)) last.addClass("is-missing");
        }
      });
      shown += slice.length;
      sentinel.remove();
      if (shown < names.length) {
        list.appendChild(sentinel);
        io.observe(sentinel);
      }
    };
    const sentinel = createDiv({ cls: "doc-style-font-sentinel" });
    const io = new IntersectionObserver((entries) => {
      if (entries.some((e) => e.isIntersecting)) {
        io.disconnect();
        more();
      }
    }, { root: list });
    more();
  };
  const foot = el.createDiv({ cls: "doc-style-font-foot" });
  const manual = foot.createEl("button", { cls: "doc-style-font-item is-manual", attr: { type: "button" } });
  (0, import_obsidian4.setIcon)(manual.createSpan(), "pencil");
  manual.createSpan({ text: "\u624B\u52A8\u8F93\u5165\u5B57\u4F53\u540D\u2026" });
  manual.addEventListener("click", () => {
    void promptText(ctx.app, { title: "\u8F93\u5165\u5B57\u4F53\u540D", desc: "\u4E2D\u6587\u540D\u6216\u82F1\u6587\u540D\u90FD\u53EF\u4EE5\uFF0C\u4F8B\u5982\u300C\u65B9\u6B63\u5C0F\u6807\u5B8B\u7B80\u4F53\u300D\u6216\u300CTimes New Roman\u300D\u3002\u672A\u5B89\u88C5\u65F6\u4F1A\u56DE\u9000\u5230\u4E3B\u9898\u5B57\u4F53\u3002", placeholder: "\u5B57\u4F53\u540D" }).then((v) => {
      if (v) onPick(v);
    });
  });
  search.addEventListener("input", render);
  render();
  window.setTimeout(() => search.focus(), 0);
}

// src/ui/preview.ts
var import_obsidian5 = require("obsidian");
var SAMPLE_MD = [
  "# \u5173\u4E8E\u52A0\u5F3A\u6587\u6863\u6392\u7248\u89C4\u8303\u7684\u901A\u77E5",
  "",
  "## \u603B\u4F53\u8981\u6C42",
  "",
  "\u4E3A\u8FDB\u4E00\u6B65\u63D0\u5347\u6587\u6863\u8D28\u91CF\uFF0C\u73B0\u5C31\u6392\u7248\u6709\u5173\u4E8B\u9879\u901A\u77E5\u5982\u4E0B\u3002\u6B63\u6587\u6BB5\u843D\u4E2D\u82F1\u6587\u6DF7\u6392\u65F6\uFF0C\u5982 Obsidian 2026\u3001PDF \u5BFC\u51FA\u4E0E\u201C\u5F15\u53F7\u201D\u2014\u2014\u7834\u6298\u53F7\u2026\u2026\u90FD\u5E94\u5F53\u6E05\u6670\u3001\u6574\u9F50\u3002",
  "",
  "\u4E2D\u6587\u6B63\u6587\u63A8\u8350\u4E24\u7AEF\u5BF9\u9F50\u4E0E\u9996\u884C\u7F29\u8FDB\u4E24\u4E2A\u5B57\u7B26\uFF1B\u6BB5\u843D\u8F83\u957F\u65F6\uFF0C\u884C\u8DDD\u4E0E\u6BB5\u95F4\u8DDD\u51B3\u5B9A\u4E86\u9605\u8BFB\u7684\u8212\u9002\u7A0B\u5EA6\u3002The quick brown fox jumps over the lazy dog.",
  "",
  "### \u5177\u4F53\u63AA\u65BD",
  "",
  "- \u7EDF\u4E00\u5B57\u53F7\u4E0E\u5B57\u4F53\uFF0C**\u91CD\u70B9\u5185\u5BB9\u52A0\u7C97**",
  "- \u53C2\u8003[[\u6392\u7248\u89C4\u8303]]\uFF0C\u6309\u5C42\u7EA7\u8BBE\u7F6E\u6807\u9898",
  "",
  "> \u5F15\u7528\uFF1A\u7528\u4E8E\u6458\u5F55\u539F\u6587\u6216\u8865\u5145\u8BF4\u660E\uFF0C\u901A\u5E38\u6BD4\u6B63\u6587\u5F31\u5316\u4E00\u4E9B\u3002",
  "",
  "| \u9879\u76EE | \u8BF4\u660E | \u6570\u503C |",
  "| --- | --- | --- |",
  "| \u6B63\u6587 | \u4E09\u53F7\u4EFF\u5B8B | 16 \u78C5 |",
  "| \u884C\u8DDD | \u56FA\u5B9A\u503C | 28 \u78C5 |",
  "",
  "> [!note] \u63D0\u793A",
  "> \u6807\u6CE8\u6846\u91CC\u7684\u6587\u5B57\u4E5F\u53EF\u4EE5\u5355\u72EC\u8BBE\u7F6E\u3002",
  "",
  "```",
  'const \u793A\u4F8B = "\u4EE3\u7801\u5B57\u4F53";',
  "```"
].join("\n");
var SIM_LINES = [
  { cls: "HyperMD-header HyperMD-header-1", level: 1, mark: "# ", text: "\u5173\u4E8E\u52A0\u5F3A\u6587\u6863\u6392\u7248\u89C4\u8303\u7684\u901A\u77E5" },
  { cls: "", text: "" },
  { cls: "HyperMD-header HyperMD-header-2", level: 2, mark: "## ", text: "\u603B\u4F53\u8981\u6C42" },
  { cls: "", text: "\u4E3A\u8FDB\u4E00\u6B65\u63D0\u5347\u6587\u6863\u8D28\u91CF\uFF0C\u73B0\u5C31\u6392\u7248\u6709\u5173\u4E8B\u9879\u901A\u77E5\u5982\u4E0B\u3002\u4E2D\u82F1\u6587\u6DF7\u6392\u5982 Obsidian 2026\u3001\u201C\u5F15\u53F7\u201D\u2014\u2014\u7834\u6298\u53F7\u2026\u2026" },
  { cls: "", text: "" },
  { cls: "", text: "\u4E2D\u6587\u6B63\u6587\u63A8\u8350\u4E24\u7AEF\u5BF9\u9F50\u4E0E\u9996\u884C\u7F29\u8FDB\u4E24\u4E2A\u5B57\u7B26\u3002The quick brown fox jumps over the lazy dog." },
  { cls: "HyperMD-header HyperMD-header-3", level: 3, mark: "### ", text: "\u5177\u4F53\u63AA\u65BD" },
  { cls: "HyperMD-list-line HyperMD-list-line-1", mark: "- ", text: "\u7EDF\u4E00\u5B57\u53F7\u4E0E\u5B57\u4F53" },
  { cls: "HyperMD-quote HyperMD-quote-1", mark: "> ", text: "\u5F15\u7528\uFF1A\u7528\u4E8E\u6458\u5F55\u539F\u6587\u6216\u8865\u5145\u8BF4\u660E\u3002" }
];
var Preview = class {
  constructor(app, component, host, getSet, isDark) {
    this.app = app;
    this.component = component;
    this.getSet = getSet;
    this.token = 0;
    this.view = "reading";
    this.source = "sample";
    /** 当前笔记无法预览时的说明 */
    this.note = "";
    this.theme = isDark ? "dark" : "light";
    this.wrapper = host.createDiv({ cls: PREVIEW_CLASS });
    this.scope = this.wrapper.createDiv({ cls: "doc-style-preview-scope" });
    this.stage = this.scope.createDiv({ cls: "doc-style-preview-stage" });
  }
  applyScope() {
    const { set, isActive } = this.getSet();
    this.wrapper.toggleClass(FORCE_LIGHT, this.theme === "light");
    this.wrapper.toggleClass(FORCE_DARK, this.theme === "dark");
    this.wrapper.toggleClass("theme-light", this.theme === "light");
    this.wrapper.toggleClass("theme-dark", this.theme === "dark");
    this.scope.className = "doc-style-preview-scope" + (isActive ? "" : " " + set.cssClass);
  }
  async noteMarkdown() {
    const view = this.app.workspace.getActiveViewOfType(import_obsidian5.MarkdownView) ?? this.app.workspace.getMostRecentLeaf()?.view;
    const file = view instanceof import_obsidian5.MarkdownView ? view.file : null;
    if (!(file instanceof import_obsidian5.TFile)) {
      this.note = "\u6CA1\u6709\u6253\u5F00\u7684\u7B14\u8BB0\uFF0C\u663E\u793A\u6837\u7A3F";
      return null;
    }
    const text = await this.app.vault.cachedRead(file);
    this.note = `\u9884\u89C8\uFF1A${file.basename}\uFF08\u524D 4000 \u5B57\uFF09`;
    return text.slice(0, 4e3);
  }
  async render() {
    const t = ++this.token;
    this.applyScope();
    const { set } = this.getSet();
    this.stage.className = "doc-style-preview-stage";
    this.stage.empty();
    let md = SAMPLE_MD;
    this.note = "";
    if (this.source === "note") md = await this.noteMarkdown() ?? SAMPLE_MD;
    if (t !== this.token) return;
    if (this.view === "reading") {
      this.stage.addClass("markdown-rendered", "markdown-preview-view");
      await import_obsidian5.MarkdownRenderer.render(this.app, md, this.stage, "", this.component);
      if (t !== this.token) return;
      applyIndent(this.stage, true);
      numberRendered(this.stage, md, set);
    } else {
      this.stage.addClass("markdown-source-view", "mod-cm6");
      this.buildEditorSim(set);
    }
  }
  buildEditorSim(set) {
    const editor = this.stage.createDiv({ cls: "cm-editor" });
    const content = editor.createDiv({ cls: "cm-scroller" }).createDiv({ cls: "cm-content" });
    const { style, startLevel } = set.options.numbering;
    const md = SIM_LINES.map((l) => (l.mark ?? "") + l.text);
    const nums = computeNumbers(scanHeadings(md), style, startLevel);
    SIM_LINES.forEach((l, i) => {
      const line = content.createDiv({ cls: "cm-line" + (l.cls ? " " + l.cls : "") });
      if (!l.text) {
        line.createEl("br");
        return;
      }
      if (l.level) {
        const num = nums.get(i);
        line.createSpan({ cls: `cm-formatting cm-formatting-header cm-formatting-header-${l.level} cm-header cm-header-${l.level} doc-style-sim-mark`, text: l.mark });
        if (num) line.createSpan({ cls: `${NUM_CLASS} cm-${NUM_CLASS} cm-header cm-header-${l.level}`, text: num });
        line.createSpan({ cls: `cm-header cm-header-${l.level}`, text: l.text });
      } else {
        if (l.mark) line.createSpan({ cls: "cm-formatting doc-style-sim-mark", text: l.mark });
        line.createSpan({ text: l.text });
      }
    });
    const table = content.createDiv({ cls: "cm-embed-block cm-table-widget markdown-rendered" }).createEl("table");
    const head = table.createEl("thead").createEl("tr");
    ["\u9879\u76EE", "\u8BF4\u660E", "\u6570\u503C"].forEach((h) => head.createEl("th", { text: h }));
    const body = table.createEl("tbody");
    [["\u6B63\u6587", "\u4E09\u53F7\u4EFF\u5B8B", "16 \u78C5"], ["\u884C\u8DDD", "\u56FA\u5B9A\u503C", "28 \u78C5"]].forEach((r) => {
      const tr = body.createEl("tr");
      r.forEach((c) => tr.createEl("td", { text: c }));
    });
  }
  destroy() {
    this.token++;
    this.wrapper.remove();
  }
};

// src/ui/editor.ts
var StyleEditor = class {
  constructor(host, component, opts = {}) {
    this.host = host;
    this.component = component;
    this.opts = opts;
    this.current = "global";
    this.modeTab = "shared";
    this.localChange = false;
    this.fieldRows = [];
    this.renderTimer = null;
    this.themeSeg = null;
    if (opts.initialElement) this.current = opts.initialElement;
    this.rootEl = createDiv({ cls: "doc-style-editor" });
    this.rootEl.setAttr("tabindex", "-1");
    this.build();
    this.unsub = host.store.subscribe((info) => this.onStoreChange(info.fromHistory === true));
    this.resizeObserver = new ResizeObserver(() => this.rootEl.toggleClass("is-narrow", this.rootEl.clientWidth < 720));
    this.resizeObserver.observe(this.rootEl);
    this.rootEl.addEventListener("keydown", (e) => this.onKey(e));
    this.rootEl.addEventListener("mousedown", (e) => closeActivePopover(e.target));
  }
  get data() {
    return this.host.store.state;
  }
  get set() {
    return activeSet(this.data);
  }
  /** 正在编辑哪一组属性 */
  get mode() {
    return this.modeTab === "dark" ? "dark" : "light";
  }
  /* ----------------------------- 结构 ----------------------------- */
  build() {
    this.headEl = this.rootEl.createDiv({ cls: "doc-style-head" });
    const body = this.rootEl.createDiv({ cls: "doc-style-body" });
    const treeCol = body.createDiv({ cls: "doc-style-col-tree" });
    const th = treeCol.createDiv({ cls: "doc-style-tree-head" });
    th.createSpan({ text: "\u6587\u6863\u5143\u7D20" });
    this.treeCount = th.createSpan({ cls: "doc-style-count" });
    this.treeList = treeCol.createDiv({ cls: "doc-style-tree", attr: { role: "listbox", "aria-label": "\u6587\u6863\u5143\u7D20" } });
    this.treeHint = treeCol.createDiv({ cls: "doc-style-tree-hint" });
    this.propsEl = body.createDiv({ cls: "doc-style-col-props" });
    this.previewCol = body.createDiv({ cls: "doc-style-col-preview" });
    const ph = this.previewCol.createDiv({ cls: "doc-style-pv-head" });
    const phTitle = ph.createEl("button", { cls: "doc-style-pv-title", attr: { type: "button" } });
    (0, import_obsidian6.setIcon)(phTitle.createSpan({ cls: "doc-style-pv-chevron" }), "chevron-down");
    phTitle.createSpan({ text: "\u9884\u89C8" });
    phTitle.addEventListener("click", () => this.previewCol.toggleClass("is-collapsed", !this.previewCol.hasClass("is-collapsed")));
    const toggles = this.previewCol.createDiv({ cls: "doc-style-pv-toggles" });
    const stageHost = this.previewCol.createDiv({ cls: "doc-style-pv-host" });
    this.noteEl = this.previewCol.createDiv({ cls: "doc-style-pv-note" });
    this.issuesEl = this.previewCol.createDiv({ cls: "doc-style-issues" });
    this.preview = new Preview(this.host.app, this.component, stageHost, () => ({ set: this.set, isActive: true }), probeTheme().isDark);
    this.themeSeg = this.segmented(toggles, [["light", "\u660E"], ["dark", "\u6697"]], this.preview.theme, (v) => {
      this.preview.theme = v;
      void this.renderPreview();
    });
    this.segmented(toggles, [["reading", "\u9605\u8BFB"], ["editing", "\u7F16\u8F91"]], "reading", (v) => {
      this.preview.view = v;
      void this.renderPreview();
    });
    this.segmented(toggles, [["sample", "\u6837\u7A3F"], ["note", "\u5F53\u524D\u7B14\u8BB0"]], "sample", (v) => {
      this.preview.source = v;
      void this.renderPreview();
    });
    const foot = this.rootEl.createDiv({ cls: "doc-style-foot" });
    foot.createSpan({ cls: "doc-style-dot" });
    this.footState = foot.createSpan({ text: "\u5DF2\u81EA\u52A8\u4FDD\u5B58 \xB7 \u5168\u5E93\u751F\u6548" });
    foot.createDiv({ cls: "doc-style-spacer" });
    foot.createSpan({ cls: "doc-style-foot-tip", text: "Ctrl/\u2318 + Z \u64A4\u9500" });
    this.renderAll();
  }
  segmented(parent, opts, initial, on) {
    const seg = parent.createDiv({ cls: "doc-style-seg is-text is-small" });
    const btns = opts.map(([v, label]) => {
      const b = seg.createEl("button", { cls: "doc-style-seg-btn" + (v === initial ? " is-active" : ""), text: label, attr: { type: "button" } });
      b.addEventListener("click", () => {
        btns.forEach((x) => x.toggleClass("is-active", x === b));
        on(v);
      });
      return b;
    });
    return seg;
  }
  /* ----------------------------- 渲染 ----------------------------- */
  renderAll() {
    const e = this.set.elements[this.current];
    if (!e.separate) this.modeTab = "shared";
    else if (this.modeTab === "shared") this.modeTab = "light";
    this.renderHead();
    this.renderTree();
    this.renderProps();
    this.renderIssues();
    void this.renderPreview();
  }
  renderHead() {
    const h = this.headEl;
    h.empty();
    h.createSpan({ cls: "doc-style-title", text: "\u7248\u5FC3" });
    const setBtn = h.createEl("button", { cls: "doc-style-set-btn", attr: { type: "button", "aria-label": "\u5207\u6362\u6837\u5F0F\u96C6" } });
    (0, import_obsidian6.setIcon)(setBtn.createSpan(), "layers");
    setBtn.createSpan({ cls: "doc-style-set-name", text: this.set.name });
    (0, import_obsidian6.setIcon)(setBtn.createSpan({ cls: "doc-style-font-caret" }), "chevron-down");
    (0, import_obsidian6.setTooltip)(setBtn, "\u5207\u6362\u3001\u65B0\u5EFA\u3001\u5BFC\u5165\u6216\u5BFC\u51FA\u6837\u5F0F\u96C6");
    setBtn.addEventListener("click", (ev) => this.setMenu(ev));
    const tpl = h.createEl("button", { cls: "doc-style-btn", attr: { type: "button" } });
    (0, import_obsidian6.setIcon)(tpl.createSpan(), "layout-template");
    tpl.createSpan({ text: "\u6A21\u677F" });
    tpl.addEventListener("click", () => this.openTemplates());
    h.createDiv({ cls: "doc-style-spacer" });
    this.undoBtn = this.iconButton(h, "undo-2", "\u64A4\u9500\uFF08Ctrl/\u2318 + Z\uFF09", () => this.host.undo());
    this.redoBtn = this.iconButton(h, "redo-2", "\u91CD\u505A\uFF08Ctrl/\u2318 + Shift + Z\uFF09", () => this.host.redo());
    this.updateHistoryButtons();
    const more = this.iconButton(h, "more-horizontal", "\u66F4\u591A", (ev) => this.moreMenu(ev));
    more.addClass("doc-style-more");
    if (this.opts.dockable) {
      const dock = h.createEl("button", { cls: "doc-style-btn", attr: { type: "button" } });
      (0, import_obsidian6.setIcon)(dock.createSpan(), "panel-right");
      dock.createSpan({ text: "\u505C\u9760\u4FA7\u680F" });
      (0, import_obsidian6.setTooltip)(dock, "\u5728\u53F3\u4FA7\u680F\u6253\u5F00\uFF0C\u53EF\u4EE5\u8FB9\u6539\u8FB9\u770B\u771F\u5B9E\u7B14\u8BB0");
      dock.addEventListener("click", () => this.opts.onDock?.());
    }
  }
  iconButton(parent, icon, label, on) {
    const b = parent.createEl("button", { cls: "doc-style-icon-btn clickable-icon", attr: { type: "button", "aria-label": label } });
    (0, import_obsidian6.setIcon)(b, icon);
    (0, import_obsidian6.setTooltip)(b, label);
    b.addEventListener("click", on);
    return b;
  }
  updateHistoryButtons() {
    this.undoBtn?.toggleClass("is-disabled", !this.host.store.canUndo());
    this.redoBtn?.toggleClass("is-disabled", !this.host.store.canRedo());
  }
  setMenu(ev) {
    const m = new import_obsidian6.Menu();
    for (const s of this.data.sets) {
      m.addItem((i) => i.setTitle(s.name).setChecked(s.id === this.data.activeSetId).onClick(() => this.host.switchSet(s.id)));
    }
    m.addSeparator();
    m.addItem((i) => i.setTitle("\u65B0\u5EFA\u7A7A\u767D\u6837\u5F0F\u96C6\u2026").setIcon("plus").onClick(() => void this.host.newSet()));
    m.addItem((i) => i.setTitle("\u4ECE\u6A21\u677F\u65B0\u5EFA\u2026").setIcon("layout-template").onClick(() => this.openTemplates()));
    m.addItem((i) => i.setTitle("\u590D\u5236\u5F53\u524D\u6837\u5F0F\u96C6").setIcon("copy").onClick(() => this.host.duplicateSet()));
    m.addItem((i) => i.setTitle("\u91CD\u547D\u540D\u2026").setIcon("pencil").onClick(() => void this.host.renameSet()));
    if (this.data.sets.length > 1) m.addItem((i) => i.setTitle("\u5220\u9664\u5F53\u524D\u6837\u5F0F\u96C6\u2026").setIcon("trash-2").onClick(() => void this.host.deleteSet()));
    m.addSeparator();
    m.addItem((i) => i.setTitle("\u5BFC\u5165\u6837\u5F0F\u96C6\uFF08JSON\uFF09\u2026").setIcon("download").onClick(() => this.host.importSet()));
    m.addItem((i) => i.setTitle("\u5BFC\u51FA\u5F53\u524D\u6837\u5F0F\u96C6\u2026").setIcon("upload").onClick(() => this.host.exportSet()));
    m.addSeparator();
    m.addItem((i) => i.setTitle("\u53EA\u7ED9\u5F53\u524D\u7B14\u8BB0\u7528\u8FD9\u4E2A\u6837\u5F0F\u96C6\u2026").setIcon("file-check").onClick(() => void this.host.applySetToActiveNote()));
    m.showAtMouseEvent(ev);
  }
  moreMenu(ev) {
    const m = new import_obsidian6.Menu();
    m.addItem((i) => i.setTitle(`\u590D\u5236\u300C${elementName(this.current)}\u300D\u7684\u6837\u5F0F\u5230\u2026`).setIcon("copy").onClick(() => this.copyStyle()));
    m.addItem((i) => i.setTitle(`\u91CD\u7F6E\u300C${elementName(this.current)}\u300D`).setIcon("rotate-ccw").onClick(() => this.resetElement()));
    m.addSeparator();
    m.addItem((i) => i.setTitle("\u91CD\u7F6E\u5168\u90E8\u5143\u7D20\u2026").setIcon("trash-2").onClick(() => void this.host.resetAll()));
    m.addSeparator();
    m.addItem((i) => i.setTitle("\u63D2\u4EF6\u8BBE\u7F6E").setIcon("settings").onClick(() => this.host.openSettings()));
    m.showAtMouseEvent(ev);
  }
  openTemplates() {
    new TemplateModal(this.host.app, TEMPLATES, (c) => c && this.host.applyTemplate(c)).open();
  }
  /* ----------------------------- 元素树（R18 / R19） ----------------------------- */
  renderTree() {
    const list = this.treeList;
    list.empty();
    let custom = 0;
    let lastGroup = "";
    const issues = new Set(this.issues().map((i) => i.key));
    for (const def of ELEMENTS) {
      if (def.group !== lastGroup && def.group !== "\u5168\u5C40") {
        lastGroup = def.group;
        list.createDiv({ cls: "doc-style-tree-group", text: def.group });
      } else if (def.group === "\u5168\u5C40") lastGroup = "\u5168\u5C40";
      const customized = isElementCustomized(this.set.elements[def.key]);
      if (customized && def.key !== "global") custom++;
      const item = list.createEl("button", {
        cls: "doc-style-tree-item" + (def.key === this.current ? " is-active" : "") + (def.key === "global" ? " is-global" : ""),
        attr: { type: "button", role: "option", "aria-selected": String(def.key === this.current), "data-key": def.key }
      });
      const name = item.createSpan({ cls: "doc-style-tree-name", text: def.name });
      this.styleTreeName(name, def.key);
      if (issues.has(def.key)) {
        const w = item.createSpan({ cls: "doc-style-tree-warn" });
        (0, import_obsidian6.setIcon)(w, "alert-triangle");
        (0, import_obsidian6.setTooltip)(w, "\u6587\u5B57\u989C\u8272\u4E0E\u80CC\u666F\u5BF9\u6BD4\u5EA6\u4E0D\u8DB3");
      }
      if (customized) item.createSpan({ cls: "doc-style-tree-mark", attr: { "aria-label": "\u5DF2\u81EA\u5B9A\u4E49" } });
      item.addEventListener("click", () => this.select(def.key));
    }
    this.treeCount.setText(`\u5DF2\u81EA\u5B9A\u4E49 ${custom}/${ELEMENTS.length - 1}`);
    const globalCustom = isElementCustomized(this.set.elements.global);
    this.treeHint.toggle(!(custom > 0 || globalCustom));
    this.treeHint.setText("\u8FD8\u6CA1\u6709\u4EFB\u4F55\u81EA\u5B9A\u4E49\u3002\u5EFA\u8BAE\u4ECE\u300C\u5168\u5C40\u300D\u5F00\u59CB\uFF1A\u5148\u9009\u4E2D\u6587\u5B57\u4F53\uFF0C\u6240\u6709\u6807\u9898\u548C\u6B63\u6587\u4F1A\u4E00\u8D77\u53D8\u5316\uFF1B\u518D\u6309\u9700\u8C03\u6574\u5404\u7EA7\u6807\u9898\u3002");
  }
  /** 元素名用它自己的字体与相对字号显示，像 Word 的样式库 */
  styleTreeName(el, key) {
    if (key === "global" || key === "inline" || key === "code") return;
    const p = resolveProps(this.set, key, "light");
    if (p.fontFamilyCJK || p.fontFamilyLatin) el.style.setProperty("--ds-font", [p.fontFamilyLatin, p.fontFamilyCJK].filter(Boolean).map((f) => `"${f}"`).join(", "));
    const pt = p.fontSize ?? probeTheme().elements[key]?.fontSize;
    if (pt) el.style.setProperty("--ds-tree-size", `${Math.min(17, Math.max(11.5, 9 + pt * 0.32))}px`);
    const w = p.fontWeight ?? probeTheme().elements[key]?.fontWeight;
    if (w) el.style.setProperty("--ds-tree-weight", w === "700" ? "650" : "400");
  }
  select(key) {
    this.current = key;
    const e = this.set.elements[key];
    this.modeTab = e.separate ? this.modeTab === "dark" ? "dark" : "light" : "shared";
    this.renderTree();
    this.renderProps();
    this.treeList.querySelector(`[data-key="${key}"]`)?.focus();
  }
  /* ----------------------------- 属性面板 ----------------------------- */
  renderProps() {
    const c = this.propsEl;
    c.empty();
    this.fieldRows = [];
    if (!this.data.onboarded) {
      this.renderWelcome(c);
      return;
    }
    const def = getElement(this.current);
    const head = c.createDiv({ cls: "doc-style-props-head" });
    head.createDiv({ cls: "doc-style-props-title", text: def.name });
    this.renderModeTabs(head);
    const scroll = c.createDiv({ cls: "doc-style-props-scroll" });
    if (def.desc) scroll.createDiv({ cls: "doc-style-props-desc", text: def.desc });
    if (this.current === "title") this.renderTitleOptions(scroll);
    if (this.modeTab !== "shared") {
      scroll.createDiv({ cls: "doc-style-props-desc is-mode", text: this.modeTab === "dark" ? "\u6B63\u5728\u7F16\u8F91\u6697\u8272\u6A21\u5F0F\u4E0B\u7684\u6837\u5F0F\u3002" : "\u6B63\u5728\u7F16\u8F91\u660E\u8272\u6A21\u5F0F\u4E0B\u7684\u6837\u5F0F\uFF1B\u6697\u8272\u6A21\u5F0F\u6709\u5355\u72EC\u7684\u4E00\u5957\u3002" });
    }
    let group2 = "";
    let groupEl = null;
    for (const key of def.fields) {
      const f = fieldFor(this.current, key);
      if (f.group !== group2) {
        group2 = f.group;
        groupEl = scroll.createDiv({ cls: "doc-style-group" });
        groupEl.createDiv({ cls: "doc-style-group-name", text: group2 });
      }
      this.fieldRows.push(this.renderField(groupEl, key));
    }
    if (this.current === "global") this.renderSetOptions(scroll);
    const actions = c.createDiv({ cls: "doc-style-props-actions" });
    if (this.current !== "global" && this.current !== "inline") {
      const copy = actions.createEl("button", { cls: "doc-style-btn", attr: { type: "button" } });
      (0, import_obsidian6.setIcon)(copy.createSpan(), "copy");
      copy.createSpan({ text: "\u590D\u5236\u6837\u5F0F\u5230\u2026" });
      copy.addEventListener("click", () => this.copyStyle());
    }
    const reset = actions.createEl("button", { cls: "doc-style-btn", attr: { type: "button" } });
    (0, import_obsidian6.setIcon)(reset.createSpan(), "rotate-ccw");
    reset.createSpan({ text: "\u91CD\u7F6E\u6B64\u5143\u7D20" });
    reset.addEventListener("click", () => this.resetElement());
    this.refreshFields();
  }
  renderModeTabs(parent) {
    const seg = parent.createDiv({ cls: "doc-style-seg is-text is-small doc-style-mode-tabs" });
    const opts = [
      ["shared", "\u660E\u6697\u5171\u7528", "\u660E\u8272\u3001\u6697\u8272\u6A21\u5F0F\u7528\u540C\u4E00\u5957\u8BBE\u7F6E"],
      ["light", "\u660E", "\u5206\u522B\u8BBE\u7F6E\uFF1A\u660E\u8272\u6A21\u5F0F"],
      ["dark", "\u6697", "\u5206\u522B\u8BBE\u7F6E\uFF1A\u6697\u8272\u6A21\u5F0F"]
    ];
    for (const [v, label, tip] of opts) {
      const b = seg.createEl("button", { cls: "doc-style-seg-btn" + (v === this.modeTab ? " is-active" : ""), text: label, attr: { type: "button" } });
      (0, import_obsidian6.setTooltip)(b, tip);
      b.addEventListener("click", () => this.setModeTab(v));
    }
  }
  setModeTab(v) {
    if (v === this.modeTab) return;
    const key = this.current;
    const e = this.set.elements[key];
    if (v === "shared" && e.separate) {
      this.host.store.update(`\u5408\u5E76\u300C${elementName(key)}\u300D\u7684\u660E\u6697\u8BBE\u7F6E`, (d) => {
        const el = activeSet(d).elements[key];
        el.separate = false;
        el.dark = {};
      });
      this.host.notifyUndoable(`\u300C${elementName(key)}\u300D\u6539\u4E3A\u660E\u6697\u5171\u7528\uFF0C\u6697\u8272\u7684\u5355\u72EC\u8BBE\u7F6E\u5DF2\u5220\u9664`);
    } else if (v !== "shared" && !e.separate) {
      this.host.store.update(`\u5206\u5F00\u8BBE\u7F6E\u300C${elementName(key)}\u300D\u7684\u660E\u6697`, (d) => {
        const el = activeSet(d).elements[key];
        el.separate = true;
        el.dark = clone(el.light);
      });
    }
    this.modeTab = v;
    this.renderProps();
  }
  controlCtx() {
    const heading2 = isHeadingLike(this.current);
    const minContrast = this.current === "code" || this.current === "global" ? 4.5 : heading2 || this.current === "inline" ? 3 : 4.5;
    return {
      app: this.host.app,
      recentFonts: () => this.host.recentFonts(),
      background: () => {
        const t = probeTheme();
        const wantDark = this.mode === "dark" || this.modeTab === "shared" && t.isDark;
        return wantDark === t.isDark ? t.background : t.otherBackground;
      },
      minContrast,
      fontSizePt: () => resolveProps(this.set, this.current, this.mode).fontSize ?? probeTheme().elements[this.current]?.fontSize ?? 12,
      basePx: () => probeTheme().basePx,
      isHeading: heading2
    };
  }
  renderField(parent, key) {
    const f = fieldFor(this.current, key);
    const row = parent.createDiv({ cls: "doc-style-field" });
    const labelBox = row.createDiv({ cls: "doc-style-field-label" });
    labelBox.createSpan({ text: f.label });
    const help = labelBox.createEl("button", { cls: "doc-style-help", attr: { type: "button", "aria-label": `${f.label}\u8BF4\u660E` } });
    (0, import_obsidian6.setIcon)(help, "help-circle");
    const body = row.createDiv({ cls: "doc-style-field-body" });
    const control = buildControl(f, this.controlCtx(), (v) => this.onFieldChange(key, v));
    body.appendChild(control.el);
    const status = row.createDiv({ cls: "doc-style-field-status" });
    const reset = row.createEl("button", { cls: "doc-style-reset clickable-icon", attr: { type: "button", "aria-label": "\u6062\u590D\u7EE7\u627F" } });
    (0, import_obsidian6.setIcon)(reset, "rotate-ccw");
    reset.addEventListener("click", () => this.clearField(key));
    const note = editingNote(this.current, key);
    if (note) body.createSpan({ cls: "doc-style-tag is-quiet", text: note });
    const helpText = parent.createDiv({ cls: "doc-style-help-text", text: f.help });
    helpText.hide();
    help.addEventListener("click", () => helpText.toggle(!helpText.isShown()));
    return { key, row, control, status, reset };
  }
  /** 有效显示值：自身 → 继承 → 主题 */
  displayValue(key) {
    const r = resolveProps(this.set, this.current, this.mode);
    const theme = probeTheme().elements[this.current] ?? {};
    if (key === "lineHeight") {
      if (r.lineHeightPt !== void 0) return { lineHeightPt: r.lineHeightPt };
      if (r.lineHeight !== void 0) return { lineHeight: r.lineHeight };
      return { lineHeight: theme.lineHeight ?? 1.5 };
    }
    const v = r[key];
    if (v !== void 0) return v;
    if (key === "fontFamilyCJK" || key === "fontFamilyLatin") return "";
    return theme[key];
  }
  refreshFields() {
    for (const fr of this.fieldRows) {
      const src2 = sourceOf(this.set, this.current, this.mode, fr.key);
      const own = src2.kind === "self";
      fr.row.toggleClass("is-custom", own);
      fr.row.toggleClass("is-inherited", !own);
      fr.reset.toggle(own);
      fr.status.setText(own ? "" : src2.kind === "element" ? `\u7EE7\u627F\u81EA${elementName(src2.from)}` : "\u4E3B\u9898\u9ED8\u8BA4");
      const theme = probeTheme().elements[this.current];
      const hint = (fr.key === "fontFamilyCJK" || fr.key === "fontFamilyLatin") && typeof theme?.[fr.key] === "string" ? theme[fr.key] : void 0;
      fr.control.set(this.displayValue(fr.key), hint);
    }
  }
  onFieldChange(key, v) {
    const el = this.current;
    const mode = this.mode;
    const setId = this.set.id;
    this.localChange = true;
    this.host.store.update(
      `\u4FEE\u6539\u300C${elementName(el)}\u300D\u7684${fieldFor(el, key).label}`,
      (d) => {
        const s = d.sets.find((x) => x.id === setId);
        if (!s) return;
        const p = ownProps(s, el, mode);
        if (key === "lineHeight") {
          const o = v;
          delete p.lineHeight;
          delete p.lineHeightPt;
          if (o.lineHeightPt !== void 0) p.lineHeightPt = o.lineHeightPt;
          else if (o.lineHeight !== void 0) p.lineHeight = o.lineHeight;
          return;
        }
        if (v === null || v === void 0 || v === "") delete p[key];
        else p[key] = v;
      },
      { coalesceKey: `${setId}.${el}.${mode}.${key}` }
    );
    if ((key === "fontFamilyCJK" || key === "fontFamilyLatin") && typeof v === "string" && v) this.host.onFontPicked(v);
    this.localChange = false;
  }
  clearField(key) {
    const el = this.current;
    const mode = this.mode;
    this.host.store.update(`\u6062\u590D\u300C${elementName(el)}\u300D\u7684${fieldFor(el, key).label}`, (d) => {
      const p = ownProps(activeSet(d), el, mode);
      delete p[key];
      if (key === "lineHeight") delete p.lineHeightPt;
    });
  }
  /* ----------------------------- 选项 ----------------------------- */
  /** 选项行：标签 + 说明按钮 + 控件区（返回控件区） */
  optRow(g, label, help) {
    const row = g.createDiv({ cls: "doc-style-field is-option" });
    const lb = row.createDiv({ cls: "doc-style-field-label" });
    lb.createSpan({ text: label });
    const helpBtn = lb.createEl("button", { cls: "doc-style-help", attr: { type: "button", "aria-label": `${label}\u8BF4\u660E` } });
    (0, import_obsidian6.setIcon)(helpBtn, "help-circle");
    const body = row.createDiv({ cls: "doc-style-field-body" });
    const helpText = g.createDiv({ cls: "doc-style-help-text", text: help });
    helpText.hide();
    helpBtn.addEventListener("click", () => helpText.toggle(!helpText.isShown()));
    return body;
  }
  setOption(label, fn, rerenderPreview = false) {
    this.localChange = true;
    this.host.store.update(label, (d) => fn(activeSet(d)));
    this.localChange = false;
    if (rerenderPreview) this.schedulePreview();
  }
  /** 文章标题：是否沿用标题 1 */
  renderTitleOptions(parent) {
    const g = parent.createDiv({ cls: "doc-style-group" });
    g.createDiv({ cls: "doc-style-group-name", text: "\u7EE7\u627F" });
    const body = this.optRow(g, "\u8DDF\u968F\u6807\u9898 1", "\u5F00\u542F\u540E\uFF0C\u6587\u7AE0\u6807\u9898\u6CA1\u6709\u5355\u72EC\u8BBE\u7F6E\u7684\u5C5E\u6027\u6CBF\u7528\u300C\u6807\u9898 1\u300D\uFF0C\u6539\u6807\u9898 1 \u65F6\u6587\u7AE0\u6807\u9898\u8DDF\u7740\u53D8\u3002\u5173\u95ED\u540E\u4E24\u8005\u4E92\u4E0D\u5F71\u54CD\uFF0C\u6587\u7AE0\u6807\u9898\u6CA1\u8BBE\u7F6E\u7684\u5C5E\u6027\u8DDF\u968F\u4E3B\u9898\u3002\u4E0D\u8BBA\u5F00\u5173\u5982\u4F55\uFF0C\u5728\u4E0B\u9762\u5355\u72EC\u8BBE\u7F6E\u8FC7\u7684\u5C5E\u6027\u90FD\u4EE5\u6587\u7AE0\u6807\u9898\u81EA\u5DF1\u7684\u4E3A\u51C6\u3002");
    const sw = switchControl(body, "\u8DDF\u968F\u6807\u9898 1", (on) => this.setOption(on ? "\u6587\u7AE0\u6807\u9898\u8DDF\u968F\u6807\u9898 1" : "\u6587\u7AE0\u6807\u9898\u4E0D\u518D\u8DDF\u968F\u6807\u9898 1", (s) => s.options.h1InlineTitle = on));
    sw.input.checked = this.set.options.h1InlineTitle;
  }
  renderSetOptions(parent) {
    const g = parent.createDiv({ cls: "doc-style-group" });
    g.createDiv({ cls: "doc-style-group-name", text: "\u5168\u5C40\u9009\u9879" });
    const o = this.set.options;
    const punct = switchControl(this.optRow(g, "\u4E2D\u6587\u6807\u70B9", "\u5F00\u542F\u540E\uFF0C\u4E2D\u6587\u91CC\u7684\u5F15\u53F7\u201C\u201D\u3001\u7834\u6298\u53F7\u2014\u2014\u3001\u7701\u7565\u53F7\u2026\u2026\u4F7F\u7528\u4E2D\u6587\u5B57\u4F53\u663E\u793A\uFF08\u5168\u89D2\u5B57\u5F62\uFF09\u3002\u5982\u679C\u4F60\u7684\u7B14\u8BB0\u91CC\u82F1\u6587\u53E5\u5B50\u5F88\u591A\uFF0C\u82F1\u6587\u5F15\u53F7\u4E5F\u4F1A\u53D8\u6210\u5168\u89D2\uFF0C\u53EF\u5173\u95ED\u3002"), "\u4E2D\u6587\u6807\u70B9", (on) => this.setOption("\u5207\u6362\u4E2D\u6587\u6807\u70B9\u5B57\u4F53", (s) => s.options.cjkPunctuation = on));
    punct.input.checked = o.cjkPunctuation;
    const widthBody = this.optRow(g, "\u6BCF\u884C\u5B57\u6570", "\u9650\u5236\u6B63\u6587\u5BBD\u5EA6\uFF0C\u6309\u6B63\u6587\u5B57\u53F7\u8BA1\u7B97\u6BCF\u884C\u5927\u7EA6\u591A\u5C11\u4E2A\u6C49\u5B57\u3002\u516C\u6587\u4E3A\u6BCF\u884C 28 \u5B57\u3002\u9700\u8981\u5728 Obsidian \u8BBE\u7F6E\u91CC\u5F00\u542F\u300C\u7F29\u51CF\u680F\u5BBD\u300D\u3002");
    const ws = switchControl(widthBody, "\u6BCF\u884C\u5B57\u6570", (on) => {
      wBox.toggle(on);
      this.setOption("\u8BBE\u7F6E\u6BCF\u884C\u5B57\u6570", (s) => s.options.contentWidth = on ? Number(wNum.value) || 36 : null);
    });
    ws.input.checked = o.contentWidth !== null;
    const wBox = widthBody.createDiv({ cls: "doc-style-inline" });
    wBox.toggle(o.contentWidth !== null);
    const wNum = wBox.createEl("input", { cls: "doc-style-numinput", type: "number" });
    wNum.min = "20";
    wNum.max = "80";
    wNum.value = String(o.contentWidth ?? 36);
    wBox.createSpan({ cls: "doc-style-unit", text: "\u5B57" });
    wNum.addEventListener("change", () => {
      const v = Math.round(Number(wNum.value));
      if (!Number.isFinite(v) || v < 20 || v > 80) return;
      this.setOption("\u8BBE\u7F6E\u6BCF\u884C\u5B57\u6570", (s) => s.options.contentWidth = v);
    });
    const numBody = this.optRow(g, "\u6807\u9898\u7F16\u53F7", "\u81EA\u52A8\u7ED9\u6807\u9898\u52A0\u7F16\u53F7\uFF0C\u53EA\u5728\u663E\u793A\u65F6\u751F\u6210\uFF0C\u4E0D\u4F1A\u6539\u52A8\u7B14\u8BB0\u539F\u6587\u3002\u7F16\u53F7\u7684\u5B57\u4F53\u3001\u5B57\u53F7\u3001\u989C\u8272\u4E0E\u6240\u5728\u6807\u9898\u4E00\u81F4\u3002\u516C\u6587\u5F0F\uFF1A\u4E00\u3001\uFF08\u4E00\uFF091.\uFF081\uFF09\uFF1B\u8BBA\u6587\u5F0F\uFF1A1\u30011.1\u30011.1.1\u3002");
    const sel = numBody.createEl("select", { cls: "dropdown doc-style-select" });
    [["none", "\u4E0D\u7F16\u53F7"], ["gongwen", "\u516C\u6587\u5F0F \u4E00\u3001\uFF08\u4E00\uFF091.\uFF081\uFF09"], ["thesis", "\u8BBA\u6587\u5F0F 1 / 1.1 / 1.1.1"]].forEach(([v, t]) => sel.createEl("option", { value: v, text: t }));
    sel.value = o.numbering.style;
    const lv = numBody.createEl("select", { cls: "dropdown doc-style-select" });
    [1, 2, 3].forEach((n) => lv.createEl("option", { value: String(n), text: `\u4ECE\u6807\u9898 ${n} \u5F00\u59CB` }));
    lv.value = String(o.numbering.startLevel);
    lv.toggle(o.numbering.style !== "none");
    sel.addEventListener("change", () => {
      lv.toggle(sel.value !== "none");
      this.setOption("\u8BBE\u7F6E\u6807\u9898\u7F16\u53F7", (s) => s.options.numbering.style = sel.value, true);
    });
    lv.addEventListener("change", () => this.setOption("\u8BBE\u7F6E\u7F16\u53F7\u8D77\u59CB\u7EA7\u522B", (s) => s.options.numbering.startLevel = Number(lv.value), true));
  }
  /* ----------------------------- 欢迎页（R21 / R23） ----------------------------- */
  renderWelcome(c) {
    const w = c.createDiv({ cls: "doc-style-welcome" });
    w.createEl("h3", { text: "\u6B22\u8FCE\u4F7F\u7528\u7248\u5FC3" });
    const steps = w.createEl("ol", { cls: "doc-style-welcome-steps" });
    steps.createEl("li", { text: "\u6240\u6709\u5C5E\u6027\u9ED8\u8BA4\u8DDF\u968F\u4E3B\u9898\uFF0C\u53EA\u6709\u4F60\u6539\u8FC7\u7684\u624D\u4F1A\u751F\u6548\uFF0C\u968F\u65F6\u53EF\u4EE5\u6062\u590D\u3002" });
    steps.createEl("li", { text: "\u4FEE\u6539\u7ACB\u5373\u5BF9\u6574\u4E2A\u7B14\u8BB0\u5E93\u751F\u6548\u5E76\u81EA\u52A8\u4FDD\u5B58\uFF1B\u6539\u9519\u4E86\u6309 Ctrl/\u2318 + Z \u64A4\u9500\u3002" });
    steps.createEl("li", { text: "\u8BF4\u660E\u6587\u5B57\u70B9\u6BCF\u4E00\u884C\u65C1\u8FB9\u7684\u95EE\u53F7\u67E5\u770B\u3002\u5C11\u6570\u5C5E\u6027\u53EA\u5728\u9605\u8BFB\u89C6\u56FE\u548C\u5BFC\u51FA PDF \u65F6\u751F\u6548\uFF0C\u4F1A\u6709\u6807\u6CE8\u3002" });
    w.createEl("p", { cls: "doc-style-welcome-q", text: "\u4ECE\u54EA\u91CC\u5F00\u59CB\uFF1F" });
    const grid = w.createDiv({ cls: "doc-style-template-grid" });
    for (const t of TEMPLATES) {
      const card = grid.createEl("button", { cls: "doc-style-template-card", attr: { type: "button" } });
      card.createDiv({ cls: "doc-style-template-name", text: `\u4ECE\u300C${t.name}\u300D\u5F00\u59CB` });
      card.createDiv({ cls: "doc-style-template-desc", text: t.desc });
      card.addEventListener("click", () => {
        this.host.store.update("\u5B8C\u6210\u5F15\u5BFC", (d) => d.onboarded = true, { undoable: false, styleChanged: false });
        new TemplateModal(this.host.app, [t], (ch) => ch && this.host.applyTemplate(ch), { title: "\u5957\u7528\u6A21\u677F" }).open();
      });
    }
    const own = grid.createEl("button", { cls: "doc-style-template-card is-plain", attr: { type: "button" } });
    own.createDiv({ cls: "doc-style-template-name", text: "\u4FDD\u6301\u4E3B\u9898\uFF0C\u81EA\u5DF1\u8C03" });
    own.createDiv({ cls: "doc-style-template-desc", text: "\u4ECE\u300C\u5168\u5C40\u300D\u5F00\u59CB\uFF0C\u5148\u9009\u4E2D\u6587\u5B57\u4F53\uFF0C\u518D\u9010\u9879\u8C03\u6574\u3002" });
    w.createDiv({ cls: "doc-style-welcome-author", text: `\u7248\u5FC3 \xB7 \u4F5C\u8005 ${AUTHOR.name} \u516C\u4F17\u53F7 / \u5C0F\u7EA2\u4E66\u300C${AUTHOR.wechat}\u300D` });
    own.addEventListener("click", () => {
      this.host.store.update("\u5B8C\u6210\u5F15\u5BFC", (d) => d.onboarded = true, { undoable: false, styleChanged: false });
      this.select("global");
    });
  }
  /* ----------------------------- 动作 ----------------------------- */
  copyStyle() {
    const src2 = this.current;
    new CopyStyleModal(this.host.app, src2, (choice) => {
      if (!choice || !choice.targets.length || !choice.fields.length) return;
      this.host.store.update(`\u590D\u5236\u300C${elementName(src2)}\u300D\u7684\u6837\u5F0F`, (d) => {
        const s = activeSet(d);
        const from = s.elements[src2];
        for (const t of choice.targets) {
          const to = s.elements[t];
          const allowed2 = getElement(t).fields;
          const copy = (a, b) => {
            for (const f of choice.fields) {
              if (!allowed2.includes(f)) continue;
              const keys = f === "lineHeight" ? ["lineHeight", "lineHeightPt"] : [f];
              for (const k of keys) {
                const v = a[k];
                if (v === void 0) delete b[k];
                else b[k] = v;
              }
            }
          };
          copy(from.light, to.light);
          if (from.separate) {
            if (!to.separate) {
              to.separate = true;
              to.dark = clone(to.light);
            }
            copy(from.dark, to.dark);
          } else if (to.separate) copy(from.light, to.dark);
        }
      });
      this.host.notifyUndoable(`\u5DF2\u590D\u5236\u5230 ${choice.targets.map(elementName).join("\u3001")}`);
    }).open();
  }
  resetElement() {
    const key = this.current;
    if (!isElementCustomized(this.set.elements[key])) {
      new import_obsidian6.Notice(`\u300C${elementName(key)}\u300D\u672C\u6765\u5C31\u8DDF\u968F${key === "global" ? "\u4E3B\u9898" : "\u5168\u5C40\u4E0E\u4E3B\u9898"}`);
      return;
    }
    this.host.store.update(`\u91CD\u7F6E\u300C${elementName(key)}\u300D`, (d) => {
      activeSet(d).elements[key] = { separate: false, light: {}, dark: {} };
    });
    this.host.notifyUndoable(`\u5DF2\u91CD\u7F6E\u300C${elementName(key)}\u300D`);
  }
  /* ----------------------------- 对比度检查（R09） ----------------------------- */
  issues() {
    const out = [];
    const t = probeTheme();
    const lightBg = t.isDark ? t.otherBackground : t.background;
    const darkBg = t.isDark ? t.background : t.otherBackground;
    for (const def of ELEMENTS) {
      if (def.key === "global" || def.key === "code") continue;
      const min = isHeadingLike(def.key) || def.key === "inline" ? 3 : 4.5;
      for (const mode of ["light", "dark"]) {
        const p = resolveProps(this.set, def.key, mode);
        const bg = mode === "dark" ? darkBg : lightBg;
        for (const prop of ["color", "boldColor", "linkColor"]) {
          const c = p[prop];
          if (!c || !def.fields.includes(prop)) continue;
          const r = contrastRatio(c, bg);
          if (r !== null && r < min) out.push({ key: def.key, mode, ratio: r, min, prop });
        }
      }
    }
    return out;
  }
  renderIssues() {
    const list = this.issues();
    this.issuesEl.empty();
    this.issuesEl.toggle(list.length > 0);
    if (!list.length) return;
    const head = this.issuesEl.createDiv({ cls: "doc-style-issues-head" });
    (0, import_obsidian6.setIcon)(head.createSpan(), "alert-triangle");
    head.createSpan({ text: `${list.length} \u5904\u989C\u8272\u53EF\u80FD\u770B\u4E0D\u6E05` });
    for (const i of list) {
      const shared = !this.set.elements[i.key].separate && !(i.key === "list" && this.set.elements.p.separate);
      const where = i.mode === "dark" ? shared ? "\u6697\u8272\u6A21\u5F0F\u4E0B\uFF08\u660E\u6697\u5171\u7528\u6B64\u989C\u8272\uFF09" : "\u6697\u8272\u6A21\u5F0F\u4E0B" : "\u660E\u8272\u6A21\u5F0F\u4E0B";
      const row = this.issuesEl.createEl("button", { cls: "doc-style-issue", attr: { type: "button" } });
      row.setText(`\u300C${elementName(i.key)}\u300D${where}\u5BF9\u6BD4\u5EA6 ${i.ratio.toFixed(1)}:1\uFF0C\u4F4E\u4E8E ${i.min}:1`);
      row.addEventListener("click", () => this.select(i.key));
    }
  }
  /* ----------------------------- 预览 ----------------------------- */
  schedulePreview() {
    if (this.renderTimer !== null) window.clearTimeout(this.renderTimer);
    this.renderTimer = window.setTimeout(() => {
      this.renderTimer = null;
      void this.renderPreview();
    }, 120);
  }
  async renderPreview() {
    await this.preview.render();
    this.noteEl.setText(this.preview.note);
    this.noteEl.toggle(!!this.preview.note);
  }
  /* ----------------------------- 事件 ----------------------------- */
  onStoreChange(fromHistory) {
    this.updateHistoryButtons();
    if (this.localChange && !fromHistory) {
      this.refreshFields();
      this.renderTree();
      this.renderIssues();
      this.flashSaved();
      return;
    }
    if (this.headEl.querySelector(".doc-style-set-name")?.textContent !== this.set.name) this.renderHead();
    this.renderAll();
    this.flashSaved();
  }
  flashSaved() {
    this.footState.setText("\u6B63\u5728\u4FDD\u5B58\u2026");
    window.setTimeout(() => this.footState.setText("\u5DF2\u81EA\u52A8\u4FDD\u5B58 \xB7 \u5168\u5E93\u751F\u6548"), 450);
  }
  onThemeChange() {
    invalidateProbe();
    const dark = probeTheme().isDark;
    this.preview.theme = dark ? "dark" : "light";
    this.themeSeg?.querySelectorAll(".doc-style-seg-btn").forEach((b, i) => b.toggleClass("is-active", i === 1 === dark));
    this.renderAll();
  }
  onKey(e) {
    const mod = e.ctrlKey || e.metaKey;
    const target = e.target;
    const typing = target.tagName === "INPUT" && !["checkbox", "range", "color"].includes(target.type);
    if (mod && !typing && e.key.toLowerCase() === "z") {
      e.preventDefault();
      e.stopPropagation();
      if (e.shiftKey) this.host.redo();
      else this.host.undo();
      return;
    }
    if (mod && !typing && e.key.toLowerCase() === "y") {
      e.preventDefault();
      this.host.redo();
      return;
    }
    if (e.key === "Escape") closeActivePopover();
    if ((e.key === "ArrowDown" || e.key === "ArrowUp") && target.closest(".doc-style-tree")) {
      e.preventDefault();
      const keys = ELEMENTS.map((x) => x.key);
      const i = keys.indexOf(this.current);
      const next = keys[(i + (e.key === "ArrowDown" ? 1 : -1) + keys.length) % keys.length];
      this.select(next);
    }
  }
  selectElement(key) {
    this.select(key);
  }
  destroy() {
    this.unsub();
    this.resizeObserver.disconnect();
    if (this.renderTimer !== null) window.clearTimeout(this.renderTimer);
    this.preview.destroy();
    closeActivePopover();
    this.rootEl.remove();
  }
};

// src/main.ts
var SAVE_DELAY = 400;
var DocStylePlugin = class extends import_obsidian7.Plugin {
  constructor() {
    super(...arguments);
    this.currentCss = "";
    this.editors = /* @__PURE__ */ new Set();
    this.saveTimer = null;
    this.cssFrame = null;
    this.indentOn = false;
    this.numberingKey = "";
    this.numberingVersion = 0;
  }
  async onload() {
    this.store = new Store(loadData(await this.loadData()));
    this.indentOn = anyIndent(this.store.state);
    this.numberingKey = this.numberingSignature();
    this.injectCss(true);
    this.store.subscribe((info) => this.onChange(info.styleChanged, info.fromHistory === true));
    this.addRibbonIcon("pilcrow", "\u7248\u5FC3 \xB7 \u4E2D\u6587\u6392\u7248", () => this.openModal());
    this.addCommand({ id: "open-style-editor", name: "\u6253\u5F00\u6837\u5F0F\u7F16\u8F91\u5668", callback: () => this.openModal() });
    this.addCommand({ id: "open-style-editor-sidebar", name: "\u5728\u53F3\u4FA7\u680F\u6253\u5F00\u6837\u5F0F\u7F16\u8F91\u5668", callback: () => void this.activateView() });
    this.addCommand({
      id: "edit-style-at-cursor",
      name: "\u7F16\u8F91\u5149\u6807\u6240\u5728\u5143\u7D20\u7684\u6837\u5F0F",
      editorCallback: (editor) => {
        const line = editor.getLine(editor.getCursor().line);
        void this.activateView(elementAtLine(line));
      }
    });
    this.addCommand({ id: "apply-template", name: "\u5957\u7528\u6A21\u677F\u2026", callback: () => new TemplateModal(this.app, TEMPLATES, (c) => c && this.applyTemplate(c)).open() });
    this.addCommand({ id: "switch-style-set", name: "\u5207\u6362\u6837\u5F0F\u96C6\u2026", callback: () => new SetSuggest(this.app, this.store.state.sets, (s) => this.switchSet(s.id), "\u5207\u6362\u5230\u54EA\u4E2A\u6837\u5F0F\u96C6\uFF1F").open() });
    this.addCommand({ id: "apply-set-to-note", name: "\u7ED9\u5F53\u524D\u7B14\u8BB0\u6307\u5B9A\u6837\u5F0F\u96C6\u2026", checkCallback: (checking) => this.noteCommand(checking, () => void this.applySetToActiveNote()) });
    this.addCommand({ id: "remove-set-from-note", name: "\u53D6\u6D88\u5F53\u524D\u7B14\u8BB0\u7684\u5355\u72EC\u6837\u5F0F\u96C6", checkCallback: (checking) => this.noteCommand(checking, () => void this.clearNoteSet()) });
    this.addCommand({ id: "undo-style-change", name: "\u64A4\u9500\u4E0A\u4E00\u6B21\u6837\u5F0F\u4FEE\u6539", callback: () => this.undo() });
    this.addCommand({ id: "redo-style-change", name: "\u91CD\u505A\u6837\u5F0F\u4FEE\u6539", callback: () => this.redo() });
    this.addCommand({ id: "reset-all-styles", name: "\u91CD\u7F6E\u5168\u90E8\u6837\u5F0F\uFF08\u6062\u590D\u8DDF\u968F\u4E3B\u9898\uFF09", callback: () => void this.resetAll() });
    this.registerMarkdownPostProcessor((el) => {
      if (this.indentOn) applyIndent(el, true);
    });
    this.registerMarkdownPostProcessor(numberingPostProcessor((p) => this.setForPath(p)));
    this.registerEditorExtension(numberingEditorExtension((p) => this.setForPath(p), () => this.numberingVersion));
    this.registerView(VIEW_TYPE, (leaf) => new StyleView(leaf, this));
    this.registerEvent(
      this.app.workspace.on("css-change", () => {
        invalidateProbe();
        resetInstalledCache();
        this.editors.forEach((e) => e.onThemeChange());
      })
    );
    this.registerEvent(
      this.app.metadataCache.on("changed", (file) => {
        if (this.store.state.sets.length > 1 && this.app.workspace.getActiveFile()?.path === file.path) this.bumpNumbering();
      })
    );
    this.registerDomEvent(document, "mousedown", (e) => closeActivePopover(e.target));
    this.registerDomEvent(document, "keydown", (e) => {
      if (e.key === "Escape") closeActivePopover();
    });
    this.addSettingTab(new DocStyleSettingTab(this.app, this));
  }
  onunload() {
    if (this.saveTimer !== null) {
      window.clearTimeout(this.saveTimer);
      void this.saveData(this.store.state);
    }
    if (this.cssFrame !== null) window.cancelAnimationFrame(this.cssFrame);
    closeActivePopover();
    removeIndentSpans();
    disposeSheet();
  }
  /* ----------------------------- 变更处理 ----------------------------- */
  onChange(styleChanged, fromHistory) {
    this.scheduleSave();
    if (!styleChanged) return;
    this.scheduleCss();
    const indent = anyIndent(this.store.state);
    if (indent !== this.indentOn) {
      this.indentOn = indent;
      applyIndentEverywhere(indent);
    }
    const sig = this.numberingSignature();
    if (sig !== this.numberingKey) {
      this.numberingKey = sig;
      this.bumpNumbering();
    }
    if (!fromHistory && !this.store.state.firstChangeTipShown) {
      this.store.update("\u9996\u6B21\u4FEE\u6539\u63D0\u793A", (d) => d.firstChangeTipShown = true, { undoable: false, styleChanged: false });
      this.notifyUndoable("\u5DF2\u5E94\u7528\u5230\u6574\u4E2A\u7B14\u8BB0\u5E93\u3002\u968F\u65F6\u53EF\u4EE5\u64A4\u9500\uFF0C\u6216\u5728\u8BBE\u7F6E\u91CC\u91CD\u7F6E\u3002");
    }
  }
  numberingSignature() {
    return JSON.stringify(this.store.state.sets.map((s) => [s.id, s.cssClass, s.options.numbering])) + this.store.state.activeSetId;
  }
  bumpNumbering() {
    this.numberingVersion++;
    this.app.workspace.updateOptions();
    this.app.workspace.getLeavesOfType("markdown").forEach((leaf) => {
      const v = leaf.view;
      if (v instanceof import_obsidian7.MarkdownView && v.getMode() === "preview") v.previewMode.rerender(true);
    });
  }
  scheduleSave() {
    if (this.saveTimer !== null) window.clearTimeout(this.saveTimer);
    this.saveTimer = window.setTimeout(() => {
      this.saveTimer = null;
      void this.saveData(this.store.state);
    }, SAVE_DELAY);
  }
  /** R20：拖动滑块时每帧最多生成一次 CSS */
  scheduleCss() {
    if (this.cssFrame !== null) return;
    this.cssFrame = window.requestAnimationFrame(() => {
      this.cssFrame = null;
      this.injectCss();
    });
  }
  injectCss(force = false) {
    let css = "";
    try {
      css = generateCss(this.store.state);
    } catch (e) {
      console.error("[\u7248\u5FC3] \u751F\u6210\u6837\u5F0F\u5931\u8D25", e);
      return;
    }
    if (!force && css === this.currentCss) return;
    this.currentCss = css;
    setSheetCss(css);
  }
  /* ----------------------------- 样式集 ----------------------------- */
  /** 某篇笔记适用的样式集：frontmatter cssclasses 指定的优先，否则为当前样式集 */
  setForPath(path) {
    const d = this.store.state;
    if (path && d.sets.length > 1) {
      const file = this.app.vault.getAbstractFileByPath(path);
      if (file instanceof import_obsidian7.TFile) {
        const fm = this.app.metadataCache.getFileCache(file)?.frontmatter;
        const classes = cssClassList(fm?.cssclasses ?? fm?.cssclass);
        const hit = d.sets.find((s) => s.id !== d.activeSetId && classes.includes(s.cssClass));
        if (hit) return hit;
      }
    }
    return activeSet(d);
  }
  switchSet(id) {
    if (id === this.store.state.activeSetId) return;
    const name = this.store.state.sets.find((s) => s.id === id)?.name ?? "";
    this.store.update(`\u5207\u6362\u5230\u300C${name}\u300D`, (d) => d.activeSetId = id);
    this.notifyUndoable(`\u5DF2\u5207\u6362\u5230\u300C${name}\u300D\uFF0C\u5168\u5E93\u751F\u6548`);
  }
  async newSet() {
    const name = await promptText(this.app, { title: "\u65B0\u5EFA\u6837\u5F0F\u96C6", placeholder: "\u6837\u5F0F\u96C6\u540D\u79F0", value: "\u65B0\u6837\u5F0F" });
    if (!name) return;
    const s = newStyleSet(name);
    this.store.update(`\u65B0\u5EFA\u300C${name}\u300D`, (d) => {
      d.sets.push(s);
      d.activeSetId = s.id;
    });
  }
  duplicateSet() {
    const src2 = activeSet(this.store.state);
    const copy = clone(src2);
    copy.id = newId();
    copy.cssClass = cssClassFor(copy.id);
    copy.name = `${src2.name} \u526F\u672C`;
    this.store.update(`\u590D\u5236\u300C${src2.name}\u300D`, (d) => {
      d.sets.push(copy);
      d.activeSetId = copy.id;
    });
    this.notifyUndoable(`\u5DF2\u590D\u5236\u4E3A\u300C${copy.name}\u300D`);
  }
  async renameSet() {
    const s = activeSet(this.store.state);
    const name = await promptText(this.app, { title: "\u91CD\u547D\u540D\u6837\u5F0F\u96C6", value: s.name });
    if (!name || name === s.name) return;
    this.store.update("\u91CD\u547D\u540D\u6837\u5F0F\u96C6", (d) => activeSet(d).name = name.slice(0, 40));
  }
  async deleteSet() {
    const d0 = this.store.state;
    if (d0.sets.length <= 1) return;
    const s = activeSet(d0);
    const ok = await confirmDialog(this.app, { title: "\u5220\u9664\u6837\u5F0F\u96C6", message: `\u5220\u9664\u300C${s.name}\u300D\uFF1F\u6307\u5B9A\u4E86\u8FD9\u4E2A\u6837\u5F0F\u96C6\u7684\u7B14\u8BB0\u4F1A\u6539\u7528\u5168\u5E93\u6837\u5F0F\u3002\u53EF\u4EE5\u64A4\u9500\u3002`, cta: "\u5220\u9664", danger: true });
    if (!ok) return;
    this.store.update(`\u5220\u9664\u300C${s.name}\u300D`, (d) => {
      d.sets = d.sets.filter((x) => x.id !== s.id);
      d.activeSetId = d.sets[0].id;
    });
    this.notifyUndoable(`\u5DF2\u5220\u9664\u300C${s.name}\u300D`);
  }
  applyTemplate(c) {
    const t = c.template;
    this.store.update(c.mode === "new" ? `\u4ECE\u6A21\u677F\u65B0\u5EFA\u300C${t.name}\u300D` : `\u5957\u7528\u6A21\u677F\u300C${t.name}\u300D`, (d) => {
      let target;
      if (c.mode === "new") {
        target = newStyleSet(t.name);
        d.sets.push(target);
        d.activeSetId = target.id;
      } else target = activeSet(d);
      target.elements = templateElements(t);
      target.options = templateOptions(t);
      replaceFonts(target, c.replacements);
      d.onboarded = true;
    });
    this.notifyUndoable(`\u5DF2\u5957\u7528\u300C${t.name}\u300D\u6A21\u677F`);
  }
  exportSet() {
    const s = activeSet(this.store.state);
    const blob = new Blob([exportSetJson(s)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.body.createEl("a", { href: url, attr: { download: `\u7248\u5FC3-${s.name}.json` } });
    a.click();
    a.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 2e3);
    new import_obsidian7.Notice(`\u5DF2\u5BFC\u51FA\u300C${s.name}\u300D`);
  }
  importSet() {
    const input = document.body.createEl("input", { type: "file", attr: { accept: ".json,application/json" } });
    input.addClass("doc-style-hidden-input");
    input.addEventListener("change", () => {
      const file = input.files?.[0];
      input.remove();
      if (file) void this.importFile(file);
    });
    input.click();
  }
  async importFile(file) {
    try {
      const s = importSetJson(await file.text());
      if (this.store.state.sets.some((x) => x.name === s.name)) s.name += "\uFF08\u5BFC\u5165\uFF09";
      this.store.update(`\u5BFC\u5165\u300C${s.name}\u300D`, (d) => {
        d.sets.push(s);
        d.activeSetId = s.id;
      });
      this.notifyUndoable(`\u5DF2\u5BFC\u5165\u5E76\u5207\u6362\u5230\u300C${s.name}\u300D`);
    } catch (e) {
      new import_obsidian7.Notice(`\u5BFC\u5165\u5931\u8D25\uFF1A${e instanceof Error ? e.message : String(e)}`);
    }
  }
  async resetAll() {
    const ok = await confirmDialog(this.app, {
      title: "\u91CD\u7F6E\u5168\u90E8\u6837\u5F0F",
      message: `\u6E05\u7A7A\u300C${activeSet(this.store.state).name}\u300D\u7684\u5168\u90E8\u81EA\u5B9A\u4E49\uFF0C\u6062\u590D\u8DDF\u968F\u4E3B\u9898\uFF1F\u53EF\u4EE5\u64A4\u9500\u3002`,
      cta: "\u91CD\u7F6E",
      danger: true
    });
    if (!ok) return;
    this.store.update("\u91CD\u7F6E\u5168\u90E8\u6837\u5F0F", (d) => {
      const s = activeSet(d);
      const fresh = newStyleSet(s.name);
      s.elements = fresh.elements;
      s.options = fresh.options;
    });
    this.notifyUndoable("\u5DF2\u91CD\u7F6E\u5168\u90E8\u6837\u5F0F\uFF0C\u6062\u590D\u8DDF\u968F\u4E3B\u9898");
  }
  /* ----------------------------- 按笔记套用（R24） ----------------------------- */
  noteCommand(checking, run) {
    const file = this.app.workspace.getActiveFile();
    if (!file || file.extension !== "md") return false;
    if (!checking) run();
    return true;
  }
  async applySetToActiveNote() {
    const file = this.app.workspace.getActiveFile();
    if (!file || file.extension !== "md") {
      new import_obsidian7.Notice("\u8BF7\u5148\u6253\u5F00\u4E00\u7BC7\u7B14\u8BB0");
      return;
    }
    const sets = this.store.state.sets;
    if (sets.length < 2) {
      new import_obsidian7.Notice("\u53EA\u6709\u4E00\u4E2A\u6837\u5F0F\u96C6\u3002\u5148\u65B0\u5EFA\u6216\u4ECE\u6A21\u677F\u65B0\u5EFA\u4E00\u4E2A\u6837\u5F0F\u96C6\uFF0C\u518D\u628A\u5B83\u6307\u5B9A\u7ED9\u8FD9\u7BC7\u7B14\u8BB0\u3002");
      return;
    }
    new SetSuggest(this.app, sets.filter((s) => s.id !== this.store.state.activeSetId), (s) => {
      void this.writeNoteClass(file, s.cssClass).then(() => new import_obsidian7.Notice(`\u300C${file.basename}\u300D\u6539\u7528\u300C${s.name}\u300D\u6837\u5F0F`));
    }, `\u300C${file.basename}\u300D\u4F7F\u7528\u54EA\u4E2A\u6837\u5F0F\u96C6\uFF1F\uFF08\u5176\u4F59\u7B14\u8BB0\u4E0D\u53D7\u5F71\u54CD\uFF09`).open();
  }
  async clearNoteSet() {
    const file = this.app.workspace.getActiveFile();
    if (!file) return;
    await this.writeNoteClass(file, null);
    new import_obsidian7.Notice(`\u300C${file.basename}\u300D\u6062\u590D\u4F7F\u7528\u5168\u5E93\u6837\u5F0F`);
  }
  async writeNoteClass(file, cls) {
    const ours = new Set(this.store.state.sets.map((s) => s.cssClass));
    await this.app.fileManager.processFrontMatter(file, (fm) => {
      const list = cssClassList(fm.cssclasses).filter((c) => !ours.has(c));
      if (cls) list.push(cls);
      if (list.length) fm.cssclasses = list;
      else delete fm.cssclasses;
    });
    this.bumpNumbering();
  }
  /* ----------------------------- EditorHost ----------------------------- */
  recentFonts() {
    return this.store.state.recentFonts;
  }
  onFontPicked(name) {
    this.store.update("\u8BB0\u5F55\u5B57\u4F53", (d) => {
      d.recentFonts = [name, ...d.recentFonts.filter((n) => n !== name)].slice(0, 8);
      const f = facesFor(name);
      if (f && (f.regular.length || f.bold.length)) d.fontFaces[name] = f;
    }, { undoable: false, styleChanged: !!facesFor(name) });
  }
  /** 打开字体菜单读到本机字体后，为已在使用的字体补全精确字面名 */
  async refreshFontFaces() {
    await loadFonts();
    const used = /* @__PURE__ */ new Set();
    for (const s of this.store.state.sets) for (const e of Object.values(s.elements)) for (const p of [e.light, e.dark]) {
      if (p.fontFamilyCJK) used.add(p.fontFamilyCJK);
      if (p.fontFamilyLatin) used.add(p.fontFamilyLatin);
    }
    const updates = {};
    for (const n of used) {
      const f = facesFor(n);
      if (f && JSON.stringify(f) !== JSON.stringify(this.store.state.fontFaces[n])) updates[n] = f;
    }
    if (Object.keys(updates).length) this.store.update("\u66F4\u65B0\u5B57\u4F53\u4FE1\u606F", (d) => Object.assign(d.fontFaces, updates), { undoable: false });
  }
  undo() {
    const label = this.store.undo();
    new import_obsidian7.Notice(label ? `\u5DF2\u64A4\u9500\uFF1A${label}` : "\u6CA1\u6709\u53EF\u4EE5\u64A4\u9500\u7684\u4FEE\u6539");
  }
  redo() {
    const label = this.store.redo();
    new import_obsidian7.Notice(label ? `\u5DF2\u91CD\u505A\uFF1A${label}` : "\u6CA1\u6709\u53EF\u4EE5\u91CD\u505A\u7684\u4FEE\u6539");
  }
  notifyUndoable(message) {
    const frag = createFragment();
    frag.createSpan({ text: message + " " });
    const btn2 = frag.createEl("button", { cls: "doc-style-notice-undo", text: "\u64A4\u9500" });
    const n = new import_obsidian7.Notice(frag, 6e3);
    btn2.addEventListener("click", (e) => {
      e.stopPropagation();
      this.undo();
      n.hide();
    });
  }
  openSettings() {
    const setting = this.app.setting;
    setting?.open();
    setting?.openTabById(this.manifest.id);
  }
  /* ----------------------------- 编辑器入口 ----------------------------- */
  openModal(initial) {
    new StyleModal(this.app, this, initial).open();
  }
  async activateView(initial) {
    const { workspace } = this.app;
    let leaf = workspace.getLeavesOfType(VIEW_TYPE)[0] ?? null;
    if (!leaf) {
      leaf = workspace.getRightLeaf(false);
      if (leaf) await leaf.setViewState({ type: VIEW_TYPE, active: true });
    }
    if (!leaf) return;
    await workspace.revealLeaf(leaf);
    if (initial && leaf.view instanceof StyleView) leaf.view.editor?.selectElement(initial);
  }
  registerEditor(e) {
    this.editors.add(e);
    void this.refreshFontFaces().catch(() => {
    });
  }
  unregisterEditor(e) {
    this.editors.delete(e);
  }
};
function cssClassList(raw) {
  if (Array.isArray(raw)) return raw.map((x) => String(x)).filter(Boolean);
  if (typeof raw === "string") return raw.split(/[\s,]+/).filter(Boolean);
  return [];
}
function elementAtLine(line) {
  const h = line.match(/^\s{0,3}(#{1,6})\s/);
  if (h) return "h" + h[1].length;
  if (/^\s*>\s*\[!/.test(line)) return "callout";
  if (/^\s*>/.test(line)) return "blockquote";
  if (/^\s*\|/.test(line)) return "table";
  if (/^\s*([-*+]|\d+[.)])\s/.test(line)) return "list";
  if (/^\s*(```|~~~)/.test(line)) return "code";
  return "p";
}
var StyleModal = class extends import_obsidian7.Modal {
  constructor(app, plugin, initial) {
    super(app);
    this.plugin = plugin;
    this.initial = initial;
    this.editor = null;
    this.comp = new import_obsidian7.Component();
  }
  onOpen() {
    this.modalEl.addClass("doc-style-modal");
    this.titleEl.setText("\u7248\u5FC3");
    this.titleEl.addClass("doc-style-visually-hidden");
    this.comp.load();
    this.editor = new StyleEditor(this.plugin, this.comp, {
      dockable: true,
      initialElement: this.initial,
      onDock: () => {
        this.close();
        void this.plugin.activateView();
      }
    });
    this.contentEl.addClass("doc-style-modal-content");
    this.contentEl.appendChild(this.editor.rootEl);
    this.plugin.registerEditor(this.editor);
  }
  onClose() {
    if (this.editor) {
      this.plugin.unregisterEditor(this.editor);
      this.editor.destroy();
      this.editor = null;
    }
    this.comp.unload();
    this.contentEl.empty();
  }
};
var StyleView = class extends import_obsidian7.ItemView {
  constructor(leaf, plugin) {
    super(leaf);
    this.plugin = plugin;
    this.editor = null;
  }
  getViewType() {
    return VIEW_TYPE;
  }
  getDisplayText() {
    return "\u7248\u5FC3";
  }
  getIcon() {
    return "pilcrow";
  }
  async onOpen() {
    this.contentEl.addClass("doc-style-view-content");
    this.editor = new StyleEditor(this.plugin, this);
    this.contentEl.appendChild(this.editor.rootEl);
    this.plugin.registerEditor(this.editor);
  }
  async onClose() {
    if (this.editor) {
      this.plugin.unregisterEditor(this.editor);
      this.editor.destroy();
      this.editor = null;
    }
    this.contentEl.empty();
  }
};
var SetSuggest = class extends import_obsidian7.FuzzySuggestModal {
  constructor(app, sets, onPick, placeholder) {
    super(app);
    this.sets = sets;
    this.onPick = onPick;
    this.setPlaceholder(placeholder);
  }
  getItems() {
    return this.sets;
  }
  getItemText(s) {
    return s.name;
  }
  onChooseItem(s) {
    this.onPick(s);
  }
};
var DocStyleSettingTab = class _DocStyleSettingTab extends import_obsidian7.PluginSettingTab {
  constructor(app, plugin) {
    super(app, plugin);
    this.plugin = plugin;
  }
  sections() {
    const plugin = this.plugin;
    const store = plugin.store;
    const set = () => activeSet(store.state);
    return [
      {
        rows: [
          {
            name: "\u7248\u5FC3 \xB7 \u4E2D\u6587\u6392\u7248",
            aliases: ["banxin", "\u4E2D\u6587\u6392\u7248", "\u5B57\u4F53", "\u5B57\u53F7", "\u884C\u8DDD"],
            desc: () => "\u50CF Word \u4E00\u6837\u7528\u56FE\u5F62\u754C\u9762\u8BBE\u7F6E\u6807\u9898\u3001\u6B63\u6587\u3001\u5F15\u7528\u7B49\u6837\u5F0F\u3002\u6240\u6709\u5C5E\u6027\u9ED8\u8BA4\u8DDF\u968F\u4E3B\u9898\uFF0C\u53EA\u6709\u6539\u8FC7\u7684\u624D\u4F1A\u751F\u6548\uFF1B\u4FEE\u6539\u7ACB\u5373\u5BF9\u6574\u4E2A\u7B14\u8BB0\u5E93\u751F\u6548\uFF0C\u53EF\u4EE5\u64A4\u9500\u3002"
          },
          {
            name: "\u5F53\u524D\u6837\u5F0F\u96C6",
            aliases: ["\u6837\u5F0F\u96C6"],
            desc: () => {
              const d = store.state;
              const s = set();
              const customized = Object.entries(s.elements).filter(([, e]) => isElementCustomized(e)).map(([k]) => elementName(k));
              const parts = [`\u300C${s.name}\u300D\uFF08\u5171 ${d.sets.length} \u4E2A\u6837\u5F0F\u96C6\uFF09`, customized.length ? `\u5DF2\u81EA\u5B9A\u4E49\uFF1A${customized.join("\u3001")}` : "\u8FD8\u6CA1\u6709\u4EFB\u4F55\u81EA\u5B9A\u4E49\uFF0C\u5168\u90E8\u8DDF\u968F\u4E3B\u9898\u3002"];
              if (s.options.numbering.style !== "none") parts.push(`\u6807\u9898\u7F16\u53F7\uFF1A${s.options.numbering.style === "gongwen" ? "\u516C\u6587\u5F0F" : "\u8BBA\u6587\u5F0F"}\uFF0C\u4ECE\u6807\u9898 ${s.options.numbering.startLevel} \u5F00\u59CB`);
              return parts.join(" \xB7 ");
            }
          },
          {
            name: "\u6253\u5F00\u6837\u5F0F\u7F16\u8F91\u5668",
            desc: () => "\u5728\u5F39\u7A97\u4E2D\u7F16\u8F91",
            aliases: ["\u7F16\u8F91\u6837\u5F0F"],
            build: (st) => {
              st.addButton((b) => b.setButtonText("\u6253\u5F00").setCta().onClick(() => plugin.openModal()));
            }
          },
          {
            name: "\u5728\u53F3\u4FA7\u680F\u6253\u5F00",
            desc: () => "\u8FB9\u6539\u8FB9\u770B\u771F\u5B9E\u7B14\u8BB0\uFF0C\u4E0D\u4F1A\u88AB\u5F39\u7A97\u906E\u6321",
            build: (st) => {
              st.addButton((b) => b.setButtonText("\u6253\u5F00").onClick(() => void plugin.activateView()));
            }
          },
          {
            name: "\u5957\u7528\u6A21\u677F",
            desc: () => "\u56FD\u6807\u516C\u6587 \xB7 \u5B66\u672F\u8BBA\u6587 \xB7 \u8212\u9002\u9605\u8BFB",
            aliases: ["\u516C\u6587", "\u8BBA\u6587", "\u6A21\u677F"],
            build: (st) => {
              st.addButton((b) => b.setButtonText("\u9009\u62E9\u6A21\u677F").onClick(() => new TemplateModal(this.app, TEMPLATES, (c) => {
                if (c) {
                  plugin.applyTemplate(c);
                  this.refresh();
                }
              }).open()));
            }
          }
        ]
      },
      {
        heading: "\u6309\u7B14\u8BB0\u4F7F\u7528\u4E0D\u540C\u6837\u5F0F",
        rows: [
          {
            name: "\u7ED9\u5355\u7BC7\u7B14\u8BB0\u6307\u5B9A\u6837\u5F0F\u96C6",
            desc: () => "\u6253\u5F00\u4E00\u7BC7\u7B14\u8BB0\uFF0C\u8FD0\u884C\u547D\u4EE4\u300C\u7ED9\u5F53\u524D\u7B14\u8BB0\u6307\u5B9A\u6837\u5F0F\u96C6\u300D\uFF0C\u8FD9\u7BC7\u7B14\u8BB0\u5C31\u4F1A\u6539\u7528\u9009\u4E2D\u7684\u6837\u5F0F\u96C6\uFF0C\u5176\u4F59\u7B14\u8BB0\u4E0D\u53D7\u5F71\u54CD\u3002\u4E5F\u53EF\u4EE5\u5728\u6837\u5F0F\u7F16\u8F91\u5668\u9876\u90E8\u7684\u6837\u5F0F\u96C6\u83DC\u5355\u91CC\u64CD\u4F5C\u3002",
            aliases: ["cssclasses"]
          }
        ]
      },
      {
        heading: "\u9AD8\u7EA7",
        rows: [
          {
            name: "\u964D\u4F4E\u4F18\u5148\u7EA7\u4EE5\u517C\u5BB9\u4E3B\u9898",
            desc: () => "\u5F00\u542F\u540E\uFF0C\u4E3B\u9898\u81EA\u5E26\u7684\u6392\u7248\u7EC6\u8282\u4F1A\u4F18\u5148\u4E8E\u8FD9\u91CC\u7684\u8BBE\u7F6E\u3002\u53EA\u6709\u5728\u6837\u5F0F\u4E0E\u4E3B\u9898\u51B2\u7A81\u3001\u663E\u793A\u5F02\u5E38\u65F6\u624D\u9700\u8981\u5F00\u542F\u3002",
            build: (st) => {
              st.addToggle((t) => t.setValue(store.state.reducePriority).onChange((v) => store.update("\u5207\u6362\u4F18\u5148\u7EA7", (x) => x.reducePriority = v)));
            }
          },
          {
            name: "\u91CD\u65B0\u663E\u793A\u65B0\u624B\u5F15\u5BFC",
            desc: () => "\u4E0B\u6B21\u6253\u5F00\u6837\u5F0F\u7F16\u8F91\u5668\u65F6\u663E\u793A\u6B22\u8FCE\u9875\u548C\u6A21\u677F\u9009\u62E9",
            build: (st) => {
              st.addButton((b) => b.setButtonText("\u91CD\u65B0\u663E\u793A").onClick(() => {
                store.update("\u91CD\u65B0\u663E\u793A\u5F15\u5BFC", (x) => x.onboarded = false, { undoable: false, styleChanged: false });
                new import_obsidian7.Notice("\u4E0B\u6B21\u6253\u5F00\u6837\u5F0F\u7F16\u8F91\u5668\u65F6\u4F1A\u663E\u793A\u6B22\u8FCE\u9875");
              }));
            }
          },
          {
            name: "\u91CD\u7F6E\u5168\u90E8\u6837\u5F0F",
            desc: () => "\u6E05\u7A7A\u5F53\u524D\u6837\u5F0F\u96C6\u7684\u6240\u6709\u81EA\u5B9A\u4E49\uFF0C\u6062\u590D\u8DDF\u968F\u4E3B\u9898\uFF08\u53EF\u4EE5\u64A4\u9500\uFF09\u3002\u6837\u5F0F\u901A\u8FC7\u63D2\u4EF6\u751F\u6548\uFF0C\u505C\u7528\u63D2\u4EF6\u540E\u7B14\u8BB0\u6062\u590D\u4E3B\u9898\u539F\u6837\uFF1B\u8BBE\u7F6E\u4F1A\u4FDD\u7559\uFF0C\u91CD\u65B0\u542F\u7528\u5373\u6062\u590D\u3002",
            build: (st) => {
              st.addButton((b) => b.setButtonText("\u91CD\u7F6E").setClass("mod-warning").onClick(() => {
                void plugin.resetAll().then(() => this.refresh());
              }));
            }
          }
        ]
      },
      {
        heading: "\u5173\u4E8E\u4F5C\u8005",
        rows: [
          {
            name: `\u7248\u5FC3\u7531 ${AUTHOR.name} \u5236\u4F5C`,
            desc: () => `\u66F4\u591A\u6392\u7248\u6A21\u677F\u3001\u4F7F\u7528\u6280\u5DE7\u548C\u66F4\u65B0\u9884\u544A\uFF0C\u6B22\u8FCE\u5173\u6CE8\u516C\u4F17\u53F7\u300C${AUTHOR.wechat}\u300D\u548C\u5C0F\u7EA2\u4E66\u300C${AUTHOR.xiaohongshu}\u300D\u3002\u4F7F\u7528\u4E2D\u9047\u5230\u95EE\u9898\u3001\u60F3\u8981\u65B0\u6A21\u677F\uFF0C\u4E5F\u53EF\u4EE5\u5728\u90A3\u91CC\u7559\u8A00\u3002`,
            aliases: [AUTHOR.wechat]
          }
        ]
      }
    ];
  }
  static fill(st, row) {
    st.setName(row.name);
    if (row.desc) st.setDesc(row.desc());
    row.build?.(st);
  }
  /** Obsidian 1.13+：声明式设置，可被设置搜索找到 */
  getSettingDefinitions() {
    return this.sections().map((sec) => ({
      type: "group",
      heading: sec.heading,
      cls: "doc-style-setting-group",
      items: sec.rows.map((row) => ({
        name: row.name,
        desc: row.desc?.(),
        aliases: row.aliases,
        render: (st) => _DocStyleSettingTab.fill(st, row)
      }))
    }));
  }
  /** Obsidian 1.13 以下：命令式渲染 */
  display() {
    const { containerEl } = this;
    containerEl.empty();
    for (const sec of this.sections()) {
      if (sec.heading) new import_obsidian7.Setting(containerEl).setName(sec.heading).setHeading();
      for (const row of sec.rows) _DocStyleSettingTab.fill(new import_obsidian7.Setting(containerEl), row);
    }
  }
  /** 数据变化后刷新：新版用 update()，旧版重新 display() */
  refresh() {
    const tab = this;
    if (typeof tab.update === "function") tab.update();
    else tab.display();
  }
};

/* nosourcemap */