// 搜尋時標亮搜到的字，〈秘笈列表〉（components/books/BookList.vue）和〈生死簿〉（event/badends/index.md）共用。
// 用瀏覽器的 CSS Custom Highlight API：只告訴瀏覽器哪幾段字要上色，不改頁面內容
// （格子裡的連結、角色圖示、防雷是 Vue 元件產生的，把字切開包 <mark> 會跟 Vue 打架）。
// 不支援的舊瀏覽器只是沒顏色，篩選照常。
// 顏色寫在 styles/custom.css 的 ::highlight(...)；新增一個標亮名稱要去那裡加上。
// 防雷的灰色遮罩疊在字上面，沒翻開前看不到標亮，不會漏雷。

export const canHighlight = () => typeof window !== "undefined" && !!window.CSS?.highlights && typeof Highlight === "function";

// 畫面上的字換成比對用的寫法：每個字轉小寫；給了 pattern（要有 g）的話，對到的地方用 replace 換掉
// （秘笈列表把全形比較符號換成半形）。同時記下換完的每個字來自原文的哪一段：
// 「≧」一個字會換成「>=」兩個字，搜到的位置要對回畫面上的字才標得準
export function searchForm(text, pattern, replace) {
    let out = "";
    const from = [];
    const to = [];
    const push = (s, start, end) => {
        for (let k = 0; k < s.length; k++) {
            out += s[k];
            from.push(start);
            to.push(end);
        }
    };
    let i = 0;
    if (pattern) {
        for (const m of text.matchAll(pattern)) {
            for (; i < m.index; i++) push(text[i].toLowerCase(), i, i + 1);
            push(replace(m[0]), i, i + m[0].length);
            i += m[0].length;
        }
    }
    for (; i < text.length; i++) push(text[i].toLowerCase(), i, i + 1);
    return { out, from, to };
}

// 在 el 裡找 keys（已經是比對用的寫法），回傳每個搜到的地方的 Range。
// el 裡的字串起來找（篩選也是比對整段），再對回各段文字：跨元件、跨連結的詞也標得到
export function findRanges(el, keys, toForm = searchForm) {
    const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
    const parts = [];
    let text = "";
    for (let node; (node = walker.nextNode()); ) {
        parts.push([node, text.length]);
        text += node.data;
    }
    const { out, from, to } = toForm(text);
    // 第 pos 個字落在哪段文字的第幾個字；結尾要找「pos 在這段之後」的那段，不然會落到下一段的開頭
    const locate = (pos, isEnd) => {
        for (let n = parts.length - 1; n >= 0; n--) {
            const [node, start] = parts[n];
            if (isEnd ? pos > start : pos >= start) return [node, Math.min(pos - start, node.data.length)];
        }
    };
    const ranges = [];
    for (const key of keys) {
        for (let at = out.indexOf(key); at > -1; at = out.indexOf(key, at + key.length)) {
            const range = new Range();
            range.setStart(...locate(from[at], false));
            range.setEnd(...locate(to[at + key.length - 1], true));
            ranges.push(range);
        }
    }
    return ranges;
}

// 標亮的登記是整個網站共用的：換一批要標的字用 setHighlight，離開頁面時一定要 clearHighlight
export function setHighlight(name, ranges) {
    if (!canHighlight()) return;
    const hits = new Highlight();
    for (const range of ranges) hits.add(range);
    CSS.highlights.set(name, hits);
}

export function clearHighlight(name) {
    if (canHighlight()) CSS.highlights.delete(name);
}
