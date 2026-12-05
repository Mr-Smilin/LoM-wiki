<template>
  <template v-for="(part, index) in compiledParts" :key="index">
    <component v-if="part?.type === 'component'" :is="part.component" v-bind="part.props">
      <MarkdownWrapper :content="part.children" :disable-links="disableLinks" />
    </component>
    <MdNode v-else-if="part?.type" :node="part" />
    <span v-else>{{ part }}</span>
  </template>
</template>

<script setup>
import { ref, watchEffect, getCurrentInstance, onMounted, h, resolveComponent } from 'vue';
import { withBase } from 'vitepress';
import MarkdownIt from 'markdown-it';

const props = defineProps({
  content: {
    type: [String, Array, Object],
    default: null
  },
  // 連結（含 wikilink）改以純文字渲染，供已在連結內的場景（如 WikiLink 自訂文字）避免巢狀 <a>
  disableLinks: {
    type: Boolean,
    default: false
  }
});

const instance = getCurrentInstance();
const slots = instance.slots;
const compiledParts = ref([]);

// 這兩個元件都是全域註冊，用 resolveComponent 取得以避免循環 import
const LinkPreview = resolveComponent('VPNolebaseInlineLinkPreview');
const WikiLinkComponent = resolveComponent('WikiLink');

const md = new MarkdownIt({
  breaks: true,
  html: true,
  linkify: true
});

function processHighlights(html) {
  return html.replace(/\|\|(.*?)\|\|/g, (match, p1) => {
    return `<span class="shary" tabindex="0">${p1}</span>`;
  });
}

// 先把 [[wikilink]] 換成佔位元素，內文（可能含已渲染的 HTML）藏進屬性，
// 讓後續的 DOM 解析把它當成單一節點處理
function markWikiLinks(html) {
  return html.replace(/\[\[([^\]]+)\]\]/g, (match, text) => {
    return `<span data-md-wikilink="${escapeAttr(text)}"></span>`;
  });
}

function escapeAttr(text) {
  return text
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

// 字串 → markdown 渲染 → DOM 解析 → 節點描述樹
// 用 DOM 走訪取代字串切割，連結被抽換成元件時外層標籤（strong/em/span 等）的巢狀結構才能保留
function parseString(text) {
  let html = md.renderInline(text.trim());
  html = processHighlights(html);
  html = markWikiLinks(html);
  const doc = new DOMParser().parseFromString(html, 'text/html');
  return Array.from(doc.body.childNodes)
    .map(domToNode)
    .filter(node => node !== null);
}

function domToNode(node) {
  if (node.nodeType === Node.TEXT_NODE) {
    return { type: 'text', text: node.textContent };
  }
  if (node.nodeType !== Node.ELEMENT_NODE) {
    return null;
  }
  if (node.hasAttribute('data-md-wikilink')) {
    return { type: 'wikilink', text: node.getAttribute('data-md-wikilink') };
  }
  // 註腳引用的 <a> 留成一般元素：要保留 id（參考資料的 ↩︎ 靠它跳回來），也不需要連結預覽
  if (node.tagName === 'A' && !node.closest('.footnote-ref')) {
    return {
      type: 'link',
      href: normalizeHref(node.getAttribute('href')),
      children: mapChildren(node)
    };
  }
  const tag = node.tagName.toLowerCase();
  if (tag === 'script') {
    return null;
  }
  const attrs = {};
  for (const attr of node.attributes) {
    attrs[attr.name] = attr.value;
  }
  return {
    type: 'element',
    tag,
    attrs,
    children: mapChildren(node)
  };
}

function mapChildren(node) {
  return Array.from(node.childNodes)
    .map(domToNode)
    .filter(child => child !== null);
}

function normalizeHref(rawHref) {
  let href = !!rawHref ? rawHref : '#';
  href = href.endsWith('.md') ? href.slice(0, -3) : href;
  href = href.endsWith('.html') ? href.slice(0, -5) : href;
  return href.startsWith('/LoM-wiki') ? href : withBase(href);
}

function renderNode(node) {
  if (node.type === 'text') {
    return node.text;
  }
  if (node.type === 'wikilink') {
    if (props.disableLinks) {
      return wikilinkDisplayText(node.text);
    }
    return h(WikiLinkComponent, { text: node.text });
  }
  if (node.type === 'link') {
    const children = node.children.map(renderNode);
    if (props.disableLinks) {
      return children;
    }
    return h(LinkPreview, { href: node.href }, () => children);
  }
  if (node.type === 'element') {
    const attrs = node.attrs.class === 'shary'
      ? { ...node.attrs, onClickCapture: revealSpoiler, onKeydown: e => e.key === 'Enter' && revealSpoiler(e) }
      : node.attrs;
    return h(node.tag, attrs, node.children.map(renderNode));
  }
  return null;
}

// 防劇透未翻開前，點擊（含點在裡面的連結）只負責翻開，不觸發連結；翻開後維持翻開
function revealSpoiler(e) {
  const el = e.currentTarget;
  if (el.classList.contains('revealed')) return;
  e.preventDefault();
  e.stopPropagation();
  el.classList.add('revealed');
}

function wikilinkDisplayText(text) {
  const parts = text.split('|');
  return parts.length > 1 ? parts[1] : parts[0];
}

const MdNode = (nodeProps) => renderNode(nodeProps.node);
MdNode.props = { node: Object };

function textOf(item) {
  if (typeof item === 'string') return item;
  if (typeof item?.type === 'symbol' && item.type.description === 'v-txt') return item.children;
  return null;
}

function countHighlightMarks(text) {
  return (text.match(/\|\|/g) || []).length;
}

// 註腳引用（config.mjs 從元件裡切出來的 <sup class="footnote-ref"><a href="#fn1" id="fnref1">[1]</a></sup>）
// 在 slot 裡是獨立的 vnode；夾在防雷的 || 中間時，轉回 HTML 字串接進去，|| 才配得成對。不是註腳引用就回傳 null
function footnoteRefHtml(item) {
  if (item?.type !== 'sup') return null;
  const cls = item.props?.class;
  if (typeof cls !== 'string' || !cls.split(/\s+/).includes('footnote-ref')) return null;
  const a = Array.isArray(item.children) ? item.children.find(child => child?.type === 'a') : null;
  if (!a) return null;
  const label = typeof a.children === 'string'
    ? a.children
    : Array.isArray(a.children) ? a.children.map(textOf).join('') : '';
  return `<sup class="footnote-ref"><a href="${escapeAttr(a.props?.href ?? '')}" id="${escapeAttr(a.props?.id ?? '')}">${escapeAttr(label)}</a></sup>`;
}

// <br> 會把 slot 切成好幾段，各段分開找成對的 ||，防雷文字中間換行就配不起來；
// 只在某段的 || 是奇數個時，才把後面隔著 <br>（或註腳引用）的文字接成一段，接到配成對為止，其餘照舊
function joinHighlightsAcrossBreaks(items) {
  const result = [];
  let i = 0;
  while (i < items.length) {
    const text = textOf(items[i]);
    if (text === null || countHighlightMarks(text) % 2 === 0) {
      result.push(items[i]);
      i++;
      continue;
    }
    let joined = text.trim();
    let end = -1;
    for (let j = i + 1; j < items.length; j++) {
      if (items[j]?.type === 'br') {
        joined += '<br>';
        continue;
      }
      const footnoteRef = footnoteRefHtml(items[j]);
      if (footnoteRef !== null) {
        joined += footnoteRef;
        continue;
      }
      const next = textOf(items[j]);
      if (next === null) break;
      joined += next.trim();
      if (countHighlightMarks(joined) % 2 === 0) {
        end = j;
        break;
      }
    }
    if (end === -1) {
      result.push(items[i]);
      i++;
    } else {
      result.push(joined);
      i = end + 1;
    }
  }
  return result;
}

function processContent(content) {
  if (typeof content === 'string') {
    return parseString(content);
  } else if (Array.isArray(content)) {
    return joinHighlightsAcrossBreaks(content).map(item => processContent(item)).flat();
  } else if (typeof content === 'object' && content !== null) {
    if (content.type && typeof content.type !== 'symbol') {
      return [{
        type: 'component',
        component: content.type,
        props: content.props || {},
        children: content.children
      }];
    } else if (typeof content.default === 'function') {
      // 元件 vnode 的 children 可能是 slots 物件
      return processContent(content.default());
    } else if (content.children) {
      return processContent(content.children);
    }
    return [];
  } else if (content === null || content === undefined) {
    return [];
  }
  return [content];
}

onMounted(() => {
  watchEffect(() => {
    try {
      let content;
      if (props.content !== null) {
        content = props.content;
      } else {
        content = slots.default ? slots.default() : '';
      }
      compiledParts.value = processContent(content);
    } catch (error) {
      console.error('Content parsing error:', error);
      compiledParts.value = ['Error parsing content'];
    }
  });
})
</script>

<style>
.shary {
  position: relative;
  cursor: pointer;
  display: inline-block;
}

.shary::before {
  content: '';
  position: absolute;
  width: 100%;
  height: 100%;
  top: 0;
  left: 0;
  background-color: var(--vp-c-gray-2);
  border-radius: 5px;
  transition: opacity 0.3s ease;
  /* 高亮內的連結是 positioned 元素（nolebase 的 [relative=""]），需墊高遮罩才蓋得住 */
  z-index: 1;
}

/* 滑過只是預覽，遮罩仍攔點擊；點擊翻開（.revealed）後才放行連結 */
.shary:hover::before,
.shary.revealed::before {
  opacity: 0;
}

.shary.revealed::before {
  pointer-events: none;
}

/* VitePress 路由在 window capture 階段攔連結點擊，JS 擋不到；未翻開時讓連結不吃點擊，點擊落在 .shary 本身 */
.shary:not(.revealed) a {
  pointer-events: none;
}
</style>
