import "dotenv/config";
import { defineConfig } from "vitepress";
// 連結預覽
import { InlineLinkPreviewElementTransform } from "@nolebase/vitepress-plugin-inline-link-preview/markdown-it";
// 歷史貢獻
import {
	GitChangelog as NolebaseGitChangelog,
	GitChangelogMarkdownSection,
} from "@nolebase/vitepress-plugin-git-changelog/vite";
import { GitChangelog } from "./gitChangelog.mjs";
// CJK 強調記法 (「**強調**を選択」等、全角約物の直後に閉じ ** が来る場合の CommonMark 非対応を修正)
import cjkFriendly from "markdown-it-cjk-friendly";
// 註腳
import footnote from "markdown-it-footnote";

const baseUrl = "/LoM-wiki/";

// https://vitepress.dev/reference/site-config
const baseConfig = {
	title: "活俠傳wiki", // 站點名稱
	// titleTemplate: "", title | titleTemplate
	description: "Legend of Mortal Wiki", // 站點敘述
	lang: "zh-TW", // 站點語系
	base: baseUrl, // 站點子目錄
	sitemap: {
		hostname: `https://smilin.net${baseUrl}`,
	},
	appearance: "dark", // 默認深色主題
	lastUpdated: true, // 是否使用 Git 获取每个页面的最后更新时间戳
	// 秘笈列表引入的獲得方式（tools/buildBookSources.mjs 產生），不當成一頁
	srcExclude: ["system/books/_sources.md", "zh-hans/system/books/_sources.md"],
	themeConfig: {
		// https://vitepress.dev/reference/default-theme-config
		logo: {
			light: "/images/logo-light.svg",
			dark: "/images/logo-dark.svg",
		},
		siteTitle: false,
		nav: [
			{
				text: "人物",
				items: [
					{ text: "人物列表", link: "/people/characters/" },
					{ text: "稱號列表", link: "/people/title-list" },
					{ text: "陣營列表", link: "/people/factions/" },
					{ text: "江湖眾生相", link: "/people/mobs/" },
				],
				activeMatch: "/people/",
			},
			{
				text: "系統",
				items: [
					{ text: "門派設施", link: "/system/facility" },
					{ text: "秘笈列表", link: "/system/books/" },
					{ text: "技能效果", link: "/system/skill" },
					{ text: "隱藏參數列表", link: "/system/hidden-params" },
					{ text: "對戰指南", link: "/system/engagement/battle-ui" },
					{ text: "開發項目路線圖", link: "/system/forge-roadmap" },
					{ text: "道具列表", link: "/system/items" },
					{ text: "養成指令", link: "/system/training" },
					{ text: "原聲帶", link: "/system/soundtrack" },
					{ text: "四師兄商店", link: "/system/shop" },
					{ text: "彈珠台", link: "/system/pinball" },
				],
				activeMatch: "/system/",
			},
			{
				text: "事件",
				items: [
					{
						text: "劇情攻略彙總",
						link: "/event/guide-list",
					},
					{
						text: "事件列表",
						link: "/event/story-simple-table",
					},
					{
						text: "開幕前史年表",
						link: "/event/pre-game-timeline",
					},
					{ text: "風雲史(成就)", link: "/event/achievements" },
					{ text: "生死簿(驟死結局)", link: "/event/badends" },
					{ text: "汗青書(結局)", link: "/event/ends" },
					{ text: "夢境心上人", link: "/event/pursuit" },
				],
				activeMatch: "/event/",
			},
			{
				text: "其他",
				items: [
					{ text: "江湖快報(官方更新)", link: "/other/news" },
					{ text: "遊戲指南", link: "/other/guide/1-game-objective" },
					{ text: "鳥熊問答集", link: "/other/qna/" },
					{
						text: "拆包資料",
						items: [
							{
								text: "活俠傳事件分岐資料庫",
								link: "https://mortal.eraser.moe",
							},
						],
					},
					{
						text: "圖片產生器",
						items: [
							{
								text: "汗青書(結局) 圖片產生器",
								link: "/other/image-generator/end",
							},
							{
								text: "生死簿(驟死結局) 圖片產生器",
								link: "/other/image-generator/badend",
							},
						],
					},
					{ text: "唐門圖書館(google sheet)", link: "/other/lom-sheet" },
				],
				activeMatch: "/guide/",
			},
			{
				text: "協助編輯",
				items: [
					{ text: "如何開始", link: "/develop/1-start" },
					{ text: "設定檔項目說明", link: "/develop/2-vitepress" },
					{ text: "本地運行(進階)", link: "/develop/3-run-local" },
					{
						text: "Markdown 編輯須知",
						items: [
							{
								text: "基本知識",
								link: "/develop/4-example",
							},
							{
								text: "常見用法",
								link: "/develop/4-1-template.md",
							},
							{
								text: "LoM-wiki 公開組件",
								link: "/develop/4-2-wiki-template.md",
							},
							{
								text: "人物列傳組件",
								link: "/develop/4-3-character-template.md",
							},
							{
								text: "江湖快報(官方更新)頁面模塊說明",
								link: "/develop/4-4-news-template.md",
							},
						],
					},
					{
						text: "Markdown 開發參考模板",
						items: [
							{
								text: "乾淨模板",
								link: "/develop/clean-template.md",
							},
							{
								text: "角色頁面模板",
								link: "/develop/clean-character-template.md",
							},
							{
								text: "結緣攻略頁面模板",
								link: "/develop/clean-pursuit-template.md",
							},
						],
					},
				],
			},
		],

		sidebar: {
			"/develop/": [
				{
					text: "協助編輯",
					items: [
						{ text: "如何開始", link: "/develop/1-start" },
						{ text: "設定檔項目說明", link: "/develop/2-vitepress" },
						{ text: "本地運行(進階)", link: "/develop/3-run-local" },
						{
							text: "Markdown 編輯須知",
							items: [
								{
									text: "Markdown 基本知識",
									link: "/develop/4-example",
								},
								{
									text: "Markdown 常見用法",
									link: "/develop/4-1-template.md",
								},
								{
									text: "LoM-wiki 公開組件",
									link: "/develop/4-2-wiki-template.md",
								},
								{
									text: "人物列傳組件",
									link: "/develop/4-3-character-template.md",
								},
								{
									text: "江湖快報(官方更新)頁面模塊說明",
									link: "/develop/4-4-news-template.md",
								},
							],
						},
						{
							text: "Markdown 開發參考模板",
							items: [
								{
									text: "乾淨模板",
									link: "/develop/clean-template.md",
								},
								{
									text: "角色頁面模板",
									link: "/develop/clean-character-template.md",
								},
								{
									text: "結緣攻略頁面模板",
									link: "/develop/clean-pursuit-template.md",
								},
							],
						},
					],
				},
			],
			"/other/guide/": [
				{
					text: "遊戲指南",
					items: [
						{
							text: "遊戲目標",
							link: "/other/guide/1-game-objective",
						},
						{
							text: "一開始應該做些甚麼？",
							link: "/other/guide/2-how-to-start",
						},
						{
							text: "關於行動點",
							link: "/other/guide/mechanism/action-point",
						},
						{
							text: "關於心相",
							link: "/other/guide/mechanism/mood",
						},
						{
							text: "關於貢獻度",
							link: "/other/guide/mechanism/contribution",
						},
						{
							text: "關於能力值",
							link: "/other/guide/mechanism/attribute",
						},
						{
							text: "關於心上人",
							link: "/other/guide/mechanism/dream-sweetheart",
						},
						{
							text: "關於投降",
							link: "/other/guide/mechanism/surrender",
						},
						{
							text: "關於命運",
							link: "/other/guide/mechanism/destiny",
						},
						{
							text: "關於四師兄商店",
							link: "/other/guide/mechanism/brother4-selling",
						},
					],
				},
			],
			"/system/engagement/": [
				{
					text: "對戰指南",
					items: [
						{
							text: "對戰介面",
							link: "/system/engagement/battle-ui",
						},
						{
							text: "對戰指令",
							link: "/system/engagement/battle-commands",
						},
						{
							text: "人物狀態",
							link: "/system/engagement/status",
						},
						{
							text: "執行中技能",
							link: "/system/engagement/skills",
						},
						{
							text: "小建議",
							link: "/system/engagement/battle-tips",
						},
					],
				},
			],
		},

		socialLinks: [
			{ icon: "github", link: "https://github.com/Mr-Smilin/LoM-wiki" },
		],

		editLink: {
			pattern: "https://github.com/Mr-Smilin/LoM-wiki/edit/main/docs/:path",
			text: "在 Github 上編輯此頁面",
		},

		search: {
			// provider: "local",
			// options: {
			// 	locales: {
			// 		root: {
			// 			translations: {
			// 				button: {
			// 					buttonText: "搜索喔",
			// 					buttonAriaLabel: "搜索喔",
			// 				},
			// 				modal: {
			// 					noResultsText: "啊咧咧~搜尋結果跑哪去了? (・・?)",
			// 					resetButtonTitle: "重新來過啦~",
			// 					footer: {
			// 						selectText: "選好了",
			// 						navigateText: "換一個",
			// 						closeText: "掰掰~",
			// 					},
			// 				},
			// 			},
			// 		},
			// 	},
			// },
			provider: "algolia",
			options: {
				locales: {
					"zh-hans": {
						placeholder: "在这输入喔",
						translations: {
							button: {
								buttonText: "搜索喔",
								buttonAriaLabel: "搜索喔",
							},
							modal: {
								searchBox: {
									resetButtonTitle: "重新来过啦~",
									resetButtonAriaLabel: "重新来过啦~",
									cancelButtonText: "不要了啦",
									cancelButtonAriaLabel: "不要了啦",
								},
								startScreen: {
									recentSearchesTitle: "最近找过的喔",
									noRecentSearchesText: "还没找过东西喔 (>_<)",
									saveRecentSearchButtonTitle: "记住这个~",
									removeRecentSearchButtonTitle: "忘记这个~",
									favoriteSearchesTitle: "最喜欢的搜索",
									removeFavoriteSearchButtonTitle: "不喜欢了啦",
								},
								errorScreen: {
									titleText: "啊咧咧~搜索结果跑哪去了? (・・?)",
									helpText: "要不要检查一下网络连接,或是再试一次呢? ヾ(･ω･*)ﾉ",
								},
								footer: {
									selectText: "选好了",
									navigateText: "换一个",
									closeText: "掰掰~",
								},
								noResultsScreen: {
									noResultsText: "晤...找不到啦 (;´･ω･)",
									suggestedQueryText: "要不要试试这个呢?",
									reportMissingResultsText: "咦?应该要有结果吗?",
									reportMissingResultsLinkText: "告诉人家吧!",
								},
							},
						},
						searchParameters: {
							distinct: true,
							analytics: true,
							clickAnalytics: true,
						},
					},
					root: {
						placeholder: "在這輸入喔",
						translations: {
							button: {
								buttonText: "搜索喔",
								buttonAriaLabel: "搜索喔",
							},
							modal: {
								searchBox: {
									resetButtonTitle: "重新來過啦~",
									resetButtonAriaLabel: "重新來過啦~",
									cancelButtonText: "不要了啦",
									cancelButtonAriaLabel: "不要了啦",
								},
								startScreen: {
									recentSearchesTitle: "最近找過的喔",
									noRecentSearchesText: "還沒找過東西喔 (>_<)",
									saveRecentSearchButtonTitle: "記住這個~",
									removeRecentSearchButtonTitle: "忘記這個~",
									favoriteSearchesTitle: "最喜歡的搜尋",
									removeFavoriteSearchButtonTitle: "不喜歡了啦",
								},
								errorScreen: {
									titleText: "啊咧咧~搜尋結果跑哪去了? (・・?)",
									helpText: "要不要檢查一下網路連接,或是再試一次呢? ヾ(･ω･*)ﾉ",
								},
								footer: {
									selectText: "選好了",
									navigateText: "換一個",
									closeText: "掰掰~",
								},
								noResultsScreen: {
									noResultsText: "晤...找不到啦 (;´･ω･)",
									suggestedQueryText: "要不要試試這個呢?",
									reportMissingResultsText: "咦?應該要有結果嗎?",
									reportMissingResultsLinkText: "告訴人家吧!",
								},
							},
						},
						searchParameters: {
							distinct: true,
							analytics: true,
							clickAnalytics: true,
						},
					},
				},
				appId: process.env.ALGOLIA_ID,
				apiKey: process.env.ALGOLIA_KEY,
				indexName: "LoM_wiki",

				// 讓 DocSearch 真的把點擊事件送回 Algolia。
				// 這個選項沒有寫在 DocSearch v3 的官方 API 文件上,但
				// @docsearch/react 3.6.0 支援,開啟後 autocomplete-core 會自動
				// 註冊 insights plugin。搭配 theme/script/searchInsights.js
				// 預掛的 window.aa,就不會去 jsDelivr 抓 search-insights。
				insights: true,

				// DocSearch 會用 hierarchy.lvl0 把結果分組,每組預設只顯示 5 筆
				// (@docsearch/react 的 utils/groupBy.js:`maxResultsPerGroup || 5`)。
				// Algolia 的 lvl0 是 scraper 從側邊欄抓的小節,夠細,結果會散在好幾組;
				// Pagefind 沒有這個概念,只能用路徑第一層推,於是常常 20 筆全部落在
				// 同一組、只看得到 5 筆。放寬到 10 筆比較實用,而且不會多打任何請求
				// (hitsPerPage 本來就是 20)。
				maxResultsPerGroup: 10,

				/**
				 * 省 Algolia 免費額度。Algolia 是「每個按鍵算一次 search request」計費,
				 * 而 DocSearch 3.x 本身完全沒有 debounce;中文更慘,IME 組字期間瀏覽器
				 * 照樣會發 input 事件,打「襄陽」(xiangyang) 等於 9 次請求。不處理的話
				 * 免費方案的每月 10000 次很快就會見底。
				 *
				 * 注意:這個函式會被 VitePress 序列化成字串,在瀏覽器用 new Function()
				 * 還原(見 vitepress/dist/node 的 serializeFunctions),所以裡面只能用
				 * 全域物件,不可以引用任何 import 或外部變數。
				 */
				transformSearchClient: (searchClient) => {
					// 切換語系時 DocSearch 會重建 client,用 window 上的 flag
					// 確保 composition 監聽只註冊一次
					const KEY = "__lomSearchIme";
					if (typeof window !== "undefined" && !window[KEY]) {
						const state = { composing: false };
						window[KEY] = state;
						document.addEventListener(
							"compositionstart",
							() => (state.composing = true),
							true
						);
						document.addEventListener(
							"compositionend",
							() => (state.composing = false),
							true
						);
					}

					let timerId;

					return {
						...searchClient,
						search(requests) {
							// 組字中拉長等待,讓注音/拼音的中間狀態不要送出去。
							// 故意不設太長:萬一某些 IME 沒發 compositionend,最差
							// 也只是慢 0.9 秒,而不是整個搜尋壞掉。
							const composing =
								typeof window !== "undefined" &&
								window[KEY] &&
								window[KEY].composing;
							const delay = composing ? 900 : 300;

							// Algolia 官方的 debouncePromise 寫法:被取消的那幾個
							// promise 就讓它永遠不 resolve,autocomplete-core 只會
							// 採用最後一個。
							clearTimeout(timerId);
							return new Promise((resolve) => {
								timerId = setTimeout(() => {
									const runAlgolia = () =>
										searchClient.search(requests);
									// theme/script/searchEngine.js 掛上來的,
									// 負責決定要走 Algolia 還是 Pagefind。
									// 還沒載入時就照原本的走。
									const handler = window.__lomSearch;
									resolve(
										handler
											? handler.search(requests, runAlgolia)
											: runAlgolia()
									);
								}, delay);
							});
						},
					};
				},
			},
		},

		outline: {
			label: "頁面導航",
		},

		externalLinkIcon: false, // 外部連結標示
	},
	locales: {
		root: {
			label: "繁體中文",
			lang: "zh-TW",
		},
		"zh-hans": {
			label: "简体中文",
			lang: "zh-Hans",
			link: "/zh-hans/",
			themeConfig: {
				nav: [
					{
						text: "人物",
						items: [
							{ text: "人物列表", link: "/zh-hans/people/characters/" },
							{ text: "称号列表", link: "/zh-hans/people/title-list" },
							{ text: "阵营列表", link: "/zh-hans/people/factions/" },
							{ text: "江湖众生相", link: "/zh-hans/people/mobs/" },
						],
						activeMatch: "/zh-hans/people/",
					},
					{
						text: "系统",
						items: [
							{ text: "门派设施", link: "/zh-hans/system/facility" },
							{ text: "秘笈列表", link: "/zh-hans/system/books/" },
							{ text: "技能效果", link: "/zh-hans/system/skill" },
							{ text: "隐藏参数列表", link: "/zh-hans/system/hidden-params" },
							{ text: "对战指南", link: "/zh-hans/system/engagement/battle-ui" },
							{ text: "炼丹效果", link: "/zh-hans/system/pills" },
							{ text: "锻冶场、炼丹房开发路线图", link: "/zh-hans/system/forge-roadmap" },
							{ text: "道具列表", link: "/zh-hans/system/items" },
							{ text: "养成指令", link: "/zh-hans/system/training" },
							{ text: "原声带", link: "/zh-hans/system/soundtrack" },
							{ text: "四师兄商店", link: "/zh-hans/system/shop" },
							{ text: "弹珠台", link: "/zh-hans/system/pinball" },
						],
						activeMatch: "/zh-hans/system/",
					},
					{
						text: "事件",
						items: [
							{
								text: "主支线年表",
								link: "/zh-hans/event/story-branch-timeline",
							},
							{
								text: "主支线简易表格",
								link: "/zh-hans/event/story-simple-table",
							},
							{ text: "风云史(成就)", link: "/zh-hans/event/achievements" },
							{ text: "生死簿(骤死结局)", link: "/zh-hans/event/badends" },
							{ text: "汗青书(结局)", link: "/zh-hans/event/ends" },
							{ text: "梦境心上人", link: "/zh-hans/event/pursuit" },
						],
						activeMatch: "/zh-hans/event/",
					},
					{
						text: "其他",
						items: [
							{ text: "江湖快报(官方更新)", link: "/zh-hans/other/news" },
							{ text: "游戏指南", link: "/zh-hans/other/guide/1-game-objective" },
							{ text: "鸟熊问答集", link: "/zh-hans/other/qna/" },
							{
								text: "拆包资料",
								items: [
									{
										text: "v1.0.3130",
										link: "https://smilin.pse.is/LoM",
									},
								],
							},
							{
								text: "图片生成器",
								items: [
									{
										text: "汗青书(结局) 图片生成器",
										link: "/zh-hans/other/image-generator/end",
									},
									{
										text: "生死簿(骤死结局) 图片生成器",
										link: "/zh-hans/other/image-generator/badend",
									},
								],
							},
							{ text: "唐门图书馆(google sheet)", link: "/zh-hans/other/lom-sheet" },
						],
						activeMatch: "/zh-hans/other/",
					},
					{
						text: "协助编辑",
						items: [
							{ text: "如何开始", link: "/zh-hans/develop/1-start" },
							{ text: "配置文件项说明", link: "/zh-hans/develop/2-vitepress" },
							{ text: "本地运行(高级)", link: "/zh-hans/develop/3-run-local" },
							{
								text: "Markdown 编辑须知",
								items: [
									{
										text: "基本知识",
										link: "/zh-hans/develop/4-example",
									},
									{
										text: "常见用法",
										link: "/zh-hans/develop/4-1-template.md",
									},
									{
										text: "LoM-wiki 公开组件",
										link: "/zh-hans/develop/4-2-wiki-template.md",
									},
									{
										text: "人物列传组件",
										link: "/zh-hans/develop/4-3-character-template.md",
									},
									{
										text: "江湖快报(官方更新)页面模块说明",
										link: "/zh-hans/develop/4-4-news-template.md",
									},
								],
							},
							{
								text: "Markdown 开发参考模板",
								items: [
									{
										text: "干净模板",
										link: "/zh-hans/develop/clean-template.md",
									},
									{
										text: "角色页面模板",
										link: "/zh-hans/develop/clean-character-template.md",
									},
									{
										text: "结缘攻略页面模板",
										link: "/zh-hans/develop/clean-pursuit-template.md",
									},
								],
							},
						],
					},
				],
				sidebar: {
					"/zh-hans/develop/": [
						{
							text: "协助编辑",
							items: [
								{ text: "如何开始", link: "/zh-hans/develop/1-start" },
								{ text: "配置文件项说明", link: "/zh-hans/develop/2-vitepress" },
								{ text: "本地运行(高级)", link: "/zh-hans/develop/3-run-local" },
								{
									text: "Markdown 编辑须知",
									items: [
										{
											text: "Markdown 基本知识",
											link: "/zh-hans/develop/4-example",
										},
										{
											text: "Markdown 常见用法",
											link: "/zh-hans/develop/4-1-template.md",
										},
										{
											text: "LoM-wiki 公开组件",
											link: "/zh-hans/develop/4-2-wiki-template.md",
										},
										{
											text: "人物列传组件",
											link: "/zh-hans/develop/4-3-character-template.md",
										},
										{
											text: "江湖快报(官方更新)页面模块说明",
											link: "/zh-hans/develop/4-4-news-template.md",
										},
									],
								},
								{
									text: "Markdown 开发参考模板",
									items: [
										{
											text: "干净模板",
											link: "/zh-hans/develop/clean-template.md",
										},
										{
											text: "角色页面模板",
											link: "/zh-hans/develop/clean-character-template.md",
										},
										{
											text: "结缘攻略页面模板",
											link: "/zh-hans/develop/clean-pursuit-template.md",
										},
									],
								},
							],
						},
					],
					"/zh-hans/other/guide/": [
						{
							text: "游戏指南",
							items: [
								{
									text: "游戏目标",
									link: "/zh-hans/other/guide/1-game-objective",
								},
								{
									text: "一开始应该做什么？",
									link: "/zh-hans/other/guide/2-how-to-start",
								},
								{
									text: "关于行动点",
									link: "/zh-hans/other/guide/mechanism/action-point",
								},
								{
									text: "关于心相",
									link: "/zh-hans/other/guide/mechanism/mood",
								},
								{
									text: "关于贡献度",
									link: "/zh-hans/other/guide/mechanism/contribution",
								},
								{
									text: "关于能力值",
									link: "/zh-hans/other/guide/mechanism/attribute",
								},
								{
									text: "关于心上人",
									link: "/zh-hans/other/guide/mechanism/dream-sweetheart",
								},
								{
									text: "关于投降",
									link: "/zh-hans/other/guide/mechanism/surrender",
								},
								{
									text: "关于命运",
									link: "/zh-hans/other/guide/mechanism/destiny",
								},
								{
									text: "关于四师兄商店",
									link: "/zh-hans/other/guide/mechanism/brother4-selling",
								},
							],
						},
					],
					"/zh-hans/system/engagement/": [
						{
							text: "对战指南",
							items: [
								{
									text: "对战界面",
									link: "/zh-hans/system/engagement/battle-ui",
								},
								{
									text: "对战指令",
									link: "/zh-hans/system/engagement/battle-commands",
								},
								{
									text: "人物状态",
									link: "/zh-hans/system/engagement/status",
								},
								{
									text: "运行中技能",
									link: "/zh-hans/system/engagement/skills",
								},
								{
									text: "小建议",
									link: "/zh-hans/system/engagement/battle-tips",
								},
							],
						},
					],
				},
				outline: {
					label: "页面导航",
				},
				editLink: {
					pattern: "https://github.com/Mr-Smilin/LoM-wiki/edit/main/docs/:path",
					text: "在 GitHub 上编辑此页面",
				},
			},
		},
		en: {
			label: "English",
			lang: "en",
			link: "/en/",
			themeConfig: {
				nav: [
					{
						text: "People",
						items: [
							{ text: "Character List", link: "/en/people/characters/" },
							{ text: "Dream Sweetheart", link: "/en/people/dream-sweetheart" },
							{ text: "Title List", link: "/en/people/title-list" },
							{ text: "Faction List", link: "/en/people/factions/" },
						],
						activeMatch: "/en/people/",
					},
					{
						text: "System",
						items: [
							{ text: "Faction Facilities", link: "/en/system/facility" },
							{ text: "Secret Manual", link: "/en/system/books/" },
							{ text: "Skill", link: "/en/system/skill" },
							{ text: "Pills", link: "/system/pills" },
							{
								text: "Forge & Alchemy Room Development Roadmap",
								link: "/en/system/forge-roadmap",
							},
							{ text: "Items", link: "/en/system/items" },
							{ text: "Training", link: "/en/system/training" },
						],
						activeMatch: "/en/system/",
					},
					{
						text: "Event",
						items: [
							{
								text: "Main Timeline",
								link: "/en/event/story-branch-timeline",
							},
							{
								text: "Simple Timeline",
								link: "/en/event/story-simple-table",
							},
							{
								text: "Pre-Game History Timeline",
								link: "/en/event/pre-game-timeline",
							},
							{
								text: "Chronicles of Glory(Achievement)",
								link: "/en/event/achievements",
							},
							{
								text: "Book of Life and Death(badend)",
								link: "/en/event/badends",
							},
							{ text: "History Book(End)", link: "/en/event/ends" },
						],
						activeMatch: "/en/event/",
					},
					{
						text: "Other",
						items: [
							{ text: "NEWS", link: "/en/other/news" },
							{ text: "Game Guide", link: "/en/other/guide/1-game-objective" },
							{ text: "Author Q&A", link: "/en/other/qna/" },
							{
								text: "Game Data",
								items: [
									{
										text: "v1.0.3130",
										link: "https://smilin.pse.is/LoM",
									},
								],
							},
							{
								text: "Image Generator",
								items: [
									{
										text: "Historical Book (Ending) Image Generator",
										link: "/en/other/image-generator/end",
									},
									{
										text: "Book of Life and Death (Badend) Image Generator",
										link: "/en/other/image-generator/badend",
									},
								],
							},
							{ text: "唐門圖書館(google sheet)", link: "/en/other/lom-sheet" },
						],
						activeMatch: "/en/guide/",
					},
					{
						text: "Assisted Editor",
						items: [
							{
								text: "How to Start Collaborating on LoM-wiki",
								link: "/en/develop/1-start",
							},
							{
								text: "Configuration File Description",
								link: "/en/develop/2-vitepress",
							},
							{
								text: "How to Preview Changes Locally",
								link: "/en/develop/3-run-local",
							},
							{
								text: "About Markdown Editing",
								items: [
									{
										text: "Markdown Basics",
										link: "/en/develop/4-example",
									},
									{
										text: "Common Usage of Markdown",
										link: "/en/develop/4-1-template.md",
									},
									{
										text: "LoM-wiki Public Components",
										link: "/en/develop/4-2-wiki-template.md",
									},
									{
										text: "Usage of Character Biography Components",
										link: "/en/develop/4-3-character-template.md",
									},
									{
										text: "Official Update Page Module Description",
										link: "/en/develop/4-4-news-template.md",
									},
								],
							},
							{
								text: "Markdown Template",
								items: [
									{
										text: "Clean Template",
										link: "/en/develop/clean-template.md",
									},
									{
										text: "Character Page Template",
										link: "/en/develop/clean-character-template.md",
									},
								],
							},
						],
					},
				],
				sidebar: {
					"/en/develop/": [
						{
							text: "Assisted Editor",
							items: [
								{
									text: "How to Start Collaborating on LoM-wiki",
									link: "/en/develop/1-start",
								},
								{
									text: "Configuration File Description",
									link: "/en/develop/2-vitepress",
								},
								{
									text: "How to Preview Changes Locally",
									link: "/en/develop/3-run-local",
								},
								{
									text: "About Markdown Editing",
									items: [
										{
											text: "Markdown Basics",
											link: "/en/develop/4-example",
										},
										{
											text: "Common Usage of Markdown",
											link: "/en/develop/4-1-template.md",
										},
										{
											text: "LoM-wiki Public Components",
											link: "/en/develop/4-2-wiki-template.md",
										},
										{
											text: "Usage of Character Biography Components",
											link: "/en/develop/4-3-character-template.md",
										},
										{
											text: "Official Update Page Module Description",
											link: "/en/develop/4-4-news-template.md",
										},
									],
								},
								{
									text: "Markdown Template",
									items: [
										{
											text: "Clean Template",
											link: "/en/develop/clean-template.md",
										},
										{
											text: "Character Page Template",
											link: "/en/develop/clean-character-template.md",
										},
									],
								},
							],
						},
					],
					"/en/other/guide/": [
						{
							text: "Game Guide",
							items: [
								{
									text: "Game Objective",
									link: "/en/other/guide/1-game-objective",
								},
								{
									text: "What Should I Do at the Beginning?",
									link: "/en/other/guide/2-how-to-start",
								},
								{
									text: "About Action Points",
									link: "/en/other/guide/mechanism/action-point",
								},
								{
									text: "About Mood",
									link: "/en/other/guide/mechanism/mood",
								},
								{
									text: "About Contribution Points",
									link: "/en/other/guide/mechanism/contribution",
								},
								{
									text: "About Attributes",
									link: "/en/other/guide/mechanism/attribute",
								},
								{
									text: "About Sweetheart",
									link: "/en/other/guide/mechanism/dream-sweetheart",
								},
								{
									text: "About Surrender",
									link: "/en/other/guide/mechanism/surrender",
								},
								{
									text: "About Destiny",
									link: "/en/other/guide/mechanism/destiny",
								},
								{
									text: "Fourth Brother Shop Mechanism",
									link: "/en/other/guide/mechanism/brother4-selling",
								},
							],
						},
					],
				},
			},
		},
		ja: {
			label: "日本語",
			lang: "ja",
			link: "/ja/",
			themeConfig: {
				nav: [
					{
						text: "人物",
						items: [
							{ text: "人物一覧", link: "/ja/people/characters/" },
							{ text: "称号一覧", link: "/ja/people/title-list" },
							{ text: "陣営一覧", link: "/ja/people/factions/" },
							{ text: "江湖の人々", link: "/ja/people/mobs/" },
						],
						activeMatch: "/ja/people/",
					},
					{
						text: "システム",
						items: [
							{ text: "門派施設", link: "/ja/system/facility" },
							{ text: "秘笈一覧", link: "/ja/system/books/" },
							{ text: "技能効果", link: "/ja/system/skill" },
							{ text: "隠しパラメータ一覧", link: "/ja/system/hidden-params" },
							{
								text: "対戦ガイド",
								link: "/ja/system/engagement/battle-ui",
							},
							{
								text: "開発項目ロードマップ",
								link: "/ja/system/forge-roadmap",
							},
							{ text: "道具一覧", link: "/ja/system/items" },
							{ text: "養成コマンド", link: "/ja/system/training" },
							{ text: "サウンドトラック", link: "/ja/system/soundtrack" },
							{ text: "唐門月例会議", link: "/ja/system/meeting" },
							{ text: "四師兄の商店", link: "/ja/system/shop" },
							{ text: "弾珠台", link: "/ja/system/pinball" },
						],
						activeMatch: "/ja/system/",
					},
					{
						text: "イベント",
						items: [
							{
								text: "シナリオ攻略まとめ",
								link: "/ja/event/guide-list",
							},
							{
								text: "イベント一覧",
								link: "/ja/event/story-simple-table",
							},
							{
								text: "開幕前史年表",
								link: "/ja/event/pre-game-timeline",
							},
							{ text: "風雲史 (実績)", link: "/ja/event/achievements" },
							{ text: "生死簿 (バッドエンド)", link: "/ja/event/badends" },
							{ text: "汗青書 (エンディング)", link: "/ja/event/ends" },
							{ text: "夢境の想い人", link: "/ja/event/pursuit" },
						],
						activeMatch: "/ja/event/",
					},
					{
						text: "その他",
						items: [
							{ text: "江湖快報 (公式アップデート)", link: "/ja/other/news" },
							{
								text: "ゲームガイド",
								link: "/ja/other/guide/1-game-objective",
							},
							{ text: "鳥熊 Q&A 集", link: "/ja/other/qna/" },
							{ text: "用語対訳表", link: "/ja/glossary" },
							{ text: "用語解説 (武侠ジャンル用語)", link: "/ja/other/terminology" },
							{ text: "呼称表", link: "/ja/address-terms" },
							{ text: "一人称表", link: "/ja/first-person-pronouns" },
							{
								text: "日本語化MOD 版別変更点",
								link: "/ja/other/jp-mod-changes",
							},
							{
								text: "解析データ",
								items: [
									{
										text: "活俠傳事件分岐資料庫",
										link: "https://mortal.eraser.moe",
									},
								],
							},
							{
								text: "画像ジェネレーター",
								items: [
									{
										text: "汗青書 (エンディング) 画像ジェネレーター",
										link: "/ja/other/image-generator/end",
									},
									{
										text: "生死簿 (バッドエンド) 画像ジェネレーター",
										link: "/ja/other/image-generator/badend",
									},
								],
							},
							{
								text: "唐門図書館 (Google スプレッドシート)",
								link: "/ja/other/lom-sheet",
							},
						],
						activeMatch: "/ja/other/",
					},
					{
						text: "編集に参加",
						items: [
							{ text: "参加のはじめ方", link: "/ja/develop/1-start" },
							{
								text: "設定ファイル項目説明",
								link: "/ja/develop/2-vitepress",
							},
							{ text: "ローカル実行 (上級)", link: "/ja/develop/3-run-local" },
							{
								text: "Markdown 編集の心得",
								items: [
									{
										text: "基礎知識",
										link: "/ja/develop/4-example",
									},
									{
										text: "よく使う書き方",
										link: "/ja/develop/4-1-template.md",
									},
									{
										text: "LoM-wiki 公開コンポーネント",
										link: "/ja/develop/4-2-wiki-template.md",
									},
									{
										text: "人物列伝コンポーネント",
										link: "/ja/develop/4-3-character-template.md",
									},
									{
										text: "江湖快報ページモジュール説明",
										link: "/ja/develop/4-4-news-template.md",
									},
								],
							},
							{
								text: "Markdown 参考テンプレート",
								items: [
									{
										text: "クリーンテンプレート",
										link: "/ja/develop/clean-template.md",
									},
									{
										text: "キャラクターページテンプレート",
										link: "/ja/develop/clean-character-template.md",
									},
									{
										text: "結縁攻略ページテンプレート",
										link: "/ja/develop/clean-pursuit-template.md",
									},
									{
										text: "イベントページテンプレート",
										link: "/ja/develop/clean-event-template.md",
									},
								],
							},
						],
					},
				],
				sidebar: {
					"/ja/develop/": [
						{
							text: "編集に参加",
							items: [
								{ text: "参加のはじめ方", link: "/ja/develop/1-start" },
								{
									text: "設定ファイル項目説明",
									link: "/ja/develop/2-vitepress",
								},
								{
									text: "ローカル実行 (上級)",
									link: "/ja/develop/3-run-local",
								},
								{
									text: "Markdown 編集の心得",
									items: [
										{
											text: "Markdown 基礎知識",
											link: "/ja/develop/4-example",
										},
										{
											text: "Markdown よく使う書き方",
											link: "/ja/develop/4-1-template.md",
										},
										{
											text: "LoM-wiki 公開コンポーネント",
											link: "/ja/develop/4-2-wiki-template.md",
										},
										{
											text: "人物列伝コンポーネント",
											link: "/ja/develop/4-3-character-template.md",
										},
										{
											text: "江湖快報ページモジュール説明",
											link: "/ja/develop/4-4-news-template.md",
										},
									],
								},
								{
									text: "Markdown 参考テンプレート",
									items: [
										{
											text: "クリーンテンプレート",
											link: "/ja/develop/clean-template.md",
										},
										{
											text: "キャラクターページテンプレート",
											link: "/ja/develop/clean-character-template.md",
										},
										{
											text: "結縁攻略ページテンプレート",
											link: "/ja/develop/clean-pursuit-template.md",
										},
										{
											text: "イベントページテンプレート",
											link: "/ja/develop/clean-event-template.md",
										},
									],
								},
							],
						},
					],
					"/ja/other/guide/": [
						{
							text: "ゲームガイド",
							items: [
								{
									text: "ゲームの目標",
									link: "/ja/other/guide/1-game-objective",
								},
								{
									text: "最初に何をすればいい？",
									link: "/ja/other/guide/2-how-to-start",
								},
								{
									text: "行動回数について",
									link: "/ja/other/guide/mechanism/action-point",
								},
								{
									text: "心相について",
									link: "/ja/other/guide/mechanism/mood",
								},
								{
									text: "貢献度について",
									link: "/ja/other/guide/mechanism/contribution",
								},
								{
									text: "能力値について",
									link: "/ja/other/guide/mechanism/attribute",
								},
								{
									text: "想い人について",
									link: "/ja/other/guide/mechanism/dream-sweetheart",
								},
								{
									text: "降参について",
									link: "/ja/other/guide/mechanism/surrender",
								},
								{
									text: "運命について",
									link: "/ja/other/guide/mechanism/destiny",
								},
								{
									text: "四師兄の商店について",
									link: "/ja/other/guide/mechanism/brother4-selling",
								},
							],
						},
					],
					"/ja/system/engagement/": [
						{
							text: "対戦ガイド",
							items: [
								{
									text: "対戦画面",
									link: "/ja/system/engagement/battle-ui",
								},
								{
									text: "対戦コマンド",
									link: "/ja/system/engagement/battle-commands",
								},
								{
									text: "人物状態",
									link: "/ja/system/engagement/status",
								},
								{
									text: "発動中技能",
									link: "/ja/system/engagement/skills",
								},
								{
									text: "ワンポイント",
									link: "/ja/system/engagement/battle-tips",
								},
							],
						},
					],
				},
				outline: {
					label: "ページナビ",
				},
				editLink: {
					pattern: "https://github.com/Mr-Smilin/LoM-wiki/edit/main/docs/:path",
					text: "GitHub でこのページを編集",
				},
			},
		},
	},
	markdown: {
		container: {
			tipLabel: "💡提示",
			warningLabel: "⚠️警告",
			dangerLabel: "☢️危險",
			infoLabel: "📃內容",
			detailsLabel: "📖詳細內容",
		},
		image: {
			// 圖片懶加載
			lazyLoading: true,
		},
		component: {
			blockTags: [],
			// 行頭のアイコンコンポーネントがブロック扱いになると、その行が生 HTML として
			// markdown 処理を素通りし、同じ行の **強調** が展開されない。インライン指定で回避する。
			inlineTags: [
				"AchievementIcon",
				"BadendIcon",
				"BookItemIcon",
				"EndIcon",
				"FoodItemIcon",
				"Girl0Icon",
				"Girl1Icon",
				"Girl2Icon",
				"Girl3Icon",
				"Girl4Icon",
				"Girl5Icon",
				"Girl6Icon",
				"Girl7Icon",
				"Girl8Icon",
				"MoodIcon",
				"NewspaperItemIcon",
				"SpecialItemIcon",
				"TeaItemIcon",
				"WineItemIcon",
			],
		},
		config: (md) => {
			// CJK 強調: 約物+助詞の連続で強調が閉じない CommonMark 挙動を CJK 拡張規則で置換
			md.use(cjkFriendly);

			// wikilinks
			md.inline.ruler.before("link", "wikilink", (state, silent) => {
				// 走査位置そのものが [[ で始まる場合のみ処理する。未アンカーで exec すると
				// 後方にある [[...]] にマッチし、その手前のテキストごと食い潰す。
				if (state.src.charAt(state.pos) !== "[") {
					return false;
				}
				const regex = /^\[\[(.*?)\]\]/;
				const match = regex.exec(state.src.slice(state.pos));
				if (!match) return false;

				if (!silent) {
					const [fullMatch, linkText] = match;
					const token = state.push("wikilink", "", 0);
					token.content = linkText;
					token.meta = { fullMatch };
				}

				state.pos += match[0].length;
				return true;
			});

			md.renderer.rules.wikilink = (tokens, idx) => {
				const token = tokens[idx];
				return `<WikiLink text="${token.content}" />`;
			};

			// 連結預覽
			md.use(InlineLinkPreviewElementTransform);

			// 註腳
			md.use(footnote);

			// 元件裡的註腳引用（例如 <ChTd> 格子裡的 [^7]、清單裡 <MarkdownWrapper> 的 [^1]）：
			// 元件整塊是 HTML，markdown-it 不解析裡面的字，[^7] 會原樣顯示；
			// 而且這條註腳若沒有別處引用，會被當成沒人用、從參考資料整條消失。
			// 這裡把有定義的 [^x] 從 HTML 切出來，變成獨立的 inline token，
			// 交給 footnote 外掛照頁面順序編號、輸出上標連結，元件再照常把它顯示出來。
			// 元件在清單項目裡時，VitePress 給的 token 是 html_inline（不是 html_block），兩種都要處理；
			// 這裡走的是頁面這一層的 token，不會碰到段落裡真正行內的 HTML（那些在 inline token 的 children 裡）。
			md.core.ruler.after("block", "footnote_in_html_block", (state) => {
				const refs = state.env.footnotes?.refs;
				if (!refs) return;
				const tokens = [];
				for (const token of state.tokens) {
					const isHtml = token.type === "html_block" || token.type === "html_inline";
					if (!isHtml || !token.content.includes("[^")) {
						tokens.push(token);
						continue;
					}
					const pieces = [];
					const push = (type, content) => {
						const piece = new state.Token(type, "", 0);
						piece.content = content;
						piece.map = token.map;
						piece.level = token.level;
						piece.block = true;
						if (type === "inline") piece.children = [];
						pieces.push(piece);
					};
					const regex = /\[\^([^\]\s]+)\]/g;
					let last = 0;
					let match;
					while ((match = regex.exec(token.content))) {
						// 沒有定義的不動（照 markdown 原本的行為顯示原文）
						if (!(`:${match[1]}` in refs)) continue;
						push(token.type, token.content.slice(last, match.index));
						push("inline", match[0]);
						last = regex.lastIndex;
					}
					if (pieces.length === 0) {
						tokens.push(token);
						continue;
					}
					push(token.type, token.content.slice(last));
					tokens.push(...pieces);
				}
				state.tokens = tokens;
			});
		},
	},
	vite: {
		plugins: [
			// dev 沿用原插件 (開到哪頁才抓哪頁); build 改用一次抓完的版本, 見 gitChangelog.mjs
			{
				...NolebaseGitChangelog({ repoURL: () => "https://github.com/Mr-Smilin/LoM-wiki" }),
				apply: "serve",
			},
			GitChangelog({
				repoURL: "https://github.com/Mr-Smilin/LoM-wiki",
				// 只抓站內文檔; docs/zh-hans 為生成物、不在 Git 中, 明確排除
				srcDir: "docs",
				exclude: ["docs/zh-hans/"],
			}),
			GitChangelogMarkdownSection(),
		],
		ssr: {
			noExternal: ["@nolebase/*"],
		},
	},
	head: [
		[
			"link",
			{
				// rel: "preload",
				// rel: "stylesheet",
				rel: "prefetch",
				href: `${baseUrl}font/SourceHanSerifTW-Bold.otf`,
				as: "font",
				type: "font/otf",
				crossorigin: "",
			},
		],
		[
			"link",
			{
				// rel: "preload",
				// rel: "stylesheet",
				rel: "prefetch",
				href: `${baseUrl}font/SourceHanSerifTW-Regular.otf`,
				as: "font",
				type: "font/otf",
				crossorigin: "",
			},
		],
		[
			"link",
			{
				// rel: "preload",
				// rel: "stylesheet",
				rel: "prefetch",
				href: `${baseUrl}font/DFXingShuStd-W5.otf`,
				as: "font",
				type: "font/otf",
				crossorigin: "",
			},
		],
		...(!!process.env.GOOGLE_ANALYTICS
			? [
					[
						"script",
						{
							async: true,
							src:
								"https://www.googletagmanager.com/gtag/js?id=" +
								process.env.GOOGLE_ANALYTICS,
						},
					],
					[
						"script",
						{},
						`window.dataLayer = window.dataLayer || [];
						function gtag(){dataLayer.push(arguments);}
						gtag('js', new Date());
						gtag('config', '${process.env.GOOGLE_ANALYTICS}');`,
					],
			  ]
			: []),
	],
};

export default defineConfig(baseConfig);
