---
title: 生死簿
description: 猝死結局整理
aside: true
outline: [2, 3]
sidebar: true
borderless: true
tags:
    - end
    - badend
    - 結局
    - 生死簿
---

# {{ $frontmatter.title }}

:::danger 前方高能
本列表頁具有嚴重劇透，若在意遊戲體驗被破壞者，請速速離開。
:::

## 防劇透唐嬌嬌鎮樓

<p align="center"><img height="300" width="300" src="/images/characters/big_trainee_girl_1/jojo.webp"></p>

## 生死簿列表

<div class="badend-list">

<div class="bd-bar"><input class="bd-search" type="text" placeholder="搜尋編號、名稱或關鍵字" autocomplete="off" enterkeyhint="search" @input="onSearch" @compositionend="onSearch"><details class="bd-jump"><summary>跳到</summary><div class="bd-jump-menu" @click="closeJumpMenu"><a href="#生死簿-No.1">1～10</a><a href="#生死簿-No.11">11～20</a><a href="#生死簿-No.21">21～30</a><a href="#生死簿-No.31">31～40</a><a href="#生死簿-No.41">41～50</a><a href="#生死簿-No.51">51～60</a><a href="#生死簿-No.61">61～70</a><a href="#生死簿-No.71">71～80</a><a href="#生死簿-No.81">81～90</a><a href="#生死簿-No.91">91～100</a><a href="#生死簿-No.101">101～110</a><a href="#生死簿-No.111">111～120</a><a href="#生死簿-No.121">121～122</a></div></details><button type="button" class="bd-clear" @click="clearSearch">清除</button></div>

<table>
<thead>
    <tr>
        <th>結局</th>
        <th>結局名稱</th>
        <th>結局額外文字描述</th>
        <th>達成條件</th>
        <th>備註</th>
    </tr>
</thead>
<tbody>
    <tr>
        <td id="生死簿-No.1">
            <details class="bd-toggle"><summary aria-label="展開或收合"></summary></details>
            <BadendIcon :no="1">生死簿 No.1</BadendIcon>
        </td>
        <td>
            砍死
        </td>
        <td>
            被砍了以後，就流血，然後死掉。
        </td>
        <td>
            在初遇葉家兄妹事件中其他戰鬥時戰敗都會觸發
            南宮家賀禮送仇人後續戰鬥戰敗等。
        </td>
        <td class="bd-empty">
            -
        </td>
    </tr>
    <tr>
        <td id="生死簿-No.2">
            <details class="bd-toggle"><summary aria-label="展開或收合"></summary></details>
            <BadendIcon :no="2">生死簿 No.2</BadendIcon>
        </td>
        <td>
            摔死
        </td>
        <td>
            重力與地面聯手謀殺了你。
        </td>
        <td>
            1.登崖眺望選擇休息後判定失敗<br>
            2.女子房埋伏，被<Girl0Icon>小師妹</Girl0Icon>開窗推下谷<br>
            3.第一年五月下旬前觸發後山砍柴（低機率）
        </td>
        <td class="bd-empty">
            -
        </td>
    </tr>
    <tr>
        <td id="生死簿-No.3">
            <details class="bd-toggle"><summary aria-label="展開或收合"></summary></details>
            <BadendIcon :no="3">生死簿 No.3</BadendIcon>
        </td>
        <td>
            我憎惡著人間，一如人間憎惡我
        </td>
        <td>
            生命有不可承受之輕，心傷到絕地，<br>
            了無生趣，死有何懼呢？
        </td>
        <td class="bd-empty">
            -
        </td>
        <td class="bd-empty">
            -
        </td>
    </tr>
    <tr>
        <td id="生死簿-No.4">
            <details class="bd-toggle"><summary aria-label="展開或收合"></summary></details>
            <BadendIcon :no="4">生死簿 No.4</BadendIcon>
        </td>
        <td>
            毒死
        </td>
        <td>
            中毒而死。
        </td>
        <td>
            <li>煉丹房<MarkdownWrapper>[初識唐錚](/event/simple/1-04-1-初識唐錚)</MarkdownWrapper>選👉「正是找死，怎樣」</li>
            <li>任一次<MarkdownWrapper>[唐門段考](/event/simple/1-07-3-唐門段考)</MarkdownWrapper>時，🚩二師兄主考，對決落敗，並擲骰到【🎲＜10 可疑的藥】。</li>
            <li>
            崆峒留學線江陵大戰後<MarkdownWrapper>[返回唐門](/event/simple/2-10-1-返回唐門)</MarkdownWrapper>時，
            無🚩<MarkdownWrapper>[郁竹同行](/event/simple/2-10-1-啟程返唐#郁竹同行)</MarkdownWrapper><br>
            ，唐錚好感≧35，且若<Girl0Icon>唐默鈴</Girl0Icon>需選擇👉「我先隨二師兄商議正事要緊」，<br>
            且性情≤40，再選擇👉「就地受死」，觸發對決二師兄後落敗。
            </li>
        </td>
        <td class="bd-empty">
            -
        </td>
    </tr>
    <tr>
        <td id="生死簿-No.5">
            <details class="bd-toggle"><summary aria-label="展開或收合"></summary></details>
            <BadendIcon :no="5">生死簿 No.5</BadendIcon>
        </td>
        <td>
            爆頭
        </td>
        <td>
            你的腦殼爆掉了，場面異常血腥。
        </td>
        <td>
            1.初遇葉家兄妹事件時，在船上選擇裝儍後骰出失敗<br>
            2.<Girl0Icon>小師妹</Girl0Icon>比武招親晚上金烏上人來襲，選擇圍毆，打贏團戰後，追擊第一場對上鐵拳弟子決鬥戰敗且逃跑失敗(不能留學崆峒派且入門鐵拳門，不能小師妹、葉雲舟、瑞笙同行下山，否則這場決鬥直接跳過）<br>
            3.青城留學線結尾，<MarkdownWrapper>[逃離青城](/event/simple/2-11-3-逃離青城)</MarkdownWrapper>時擲骰到仙姑攔路，對決戰敗。<br>
        </td>
        <td>
            <b>捏他：</b>一般指FPS遊戲中的Headshot擊殺。
        </td>
    </tr>
    <tr>
        <td id="生死簿-No.6">
            <details class="bd-toggle"><summary aria-label="展開或收合"></summary></details>
            <BadendIcon :no="6">生死簿 No.6</BadendIcon>
        </td>
        <td>
            誰也別想欺負我<Girl0Icon>小師妹</Girl0Icon>
        </td>
        <td>
            你為了捍衛<Girl0Icon>小師妹</Girl0Icon>，挺身而出作了一回英雄，<br>
            縱使不為人知，亦死而無憾。
        </td>
        <td>
            在初遇葉家兄妹事件時，選擇嘴他們，並且骰到80以上唬過後，與閻關三煞戰鬥時戰敗或是低血量
        </td>
        <td class="bd-empty">
            -
        </td>
    </tr>
    <tr>
        <td id="生死簿-No.7">
            <details class="bd-toggle"><summary aria-label="展開或收合"></summary></details>
            <BadendIcon :no="7">生死簿 No.7</BadendIcon>
        </td>
        <td>
            屁力焦蛙
        </td>
        <td>
            從來沒見過這種歹毒的武功，佩服佩服，失敬失敬。
        </td>
        <td>
            第一年四月上旬在伙房時，遇到大師兄骰到嚇死
        </td>
        <td>
            <b>捏他：</b>《Charlie's Angels》 台灣地區譯名 - <br>
            《霹靂嬌娃》
        </td>
    </tr>
    <tr>
        <td id="生死簿-No.8">
            <details class="bd-toggle"><summary aria-label="展開或收合"></summary></details>
            <BadendIcon :no="8">生死簿 No.8</BadendIcon>
        </td>
        <td>
            我在唐門谷底
        </td>
        <td>
            以肉醬的形式。
        </td>
        <td>
            後山砍柴事件（事件摔落）<br>
            <Girl0Icon>小師妹</Girl0Icon>出嫁後女弟子房低心相觸發
        </td>
        <td>
            <b>捏他：</b>《神雕俠侶》第三十八回【生死茫茫】<br>
            我在絕情谷底
        </td>
    </tr>
    <tr>
        <td id="生死簿-No.9">
            <details class="bd-toggle"><summary aria-label="展開或收合"></summary></details>
            <BadendIcon :no="9">生死簿 No.9</BadendIcon>
        </td>
        <td>
            搞失蹤
        </td>
        <td>
            你搞失蹤，而且大家都找不到你。<br>
            無所謂，根本沒人在意你的感受。
        </td>
        <td>
            後山工作與路人俠戰鬥時戰敗
        </td>
        <td class="bd-empty">
            -
        </td>
    </tr>
    <tr>
        <td id="生死簿-No.10">
            <details class="bd-toggle"><summary aria-label="展開或收合"></summary></details>
            <BadendIcon :no="10">生死簿 No.10</BadendIcon>
        </td>
        <td>
            <Girl0Icon>小師妹</Girl0Icon>的制裁
        </td>
        <td>
            <Girl0Icon>小師妹</Girl0Icon>心地善良，等閒不會取人性命的，<br>
            你一定做了什麼天理不容的事情。
        </td>
        <td>
            第一次段考輸掉
            貢獻未滿50且道德為壞人，選項選「都我拉」
        </td>
        <td class="bd-empty">
            -
        </td>
    </tr>
    <tr>
        <td id="生死簿-No.11">
            <details class="bd-toggle"><summary aria-label="展開或收合"></summary></details>
            <BadendIcon :no="11">生死簿 No.11</BadendIcon>
        </td>
        <td>
            圍毆致死
        </td>
        <td>
            圍毆致死
        </td>
        <td>
            賀禮選殺死南宮世仇，到江陵上街閒逛，輪盤選擇熟悉的人(觸發辛儒師姐打工項目)，決鬥丐幫戰敗 <br>
            破廟線，<MarkdownWrapper>[唐門迎敵](/event/simple/2-08-2-唐門迎敵)</MarkdownWrapper>事件防守煉丹房戰敗可觸發
        </td>
        <td class="bd-empty">
            -
        </td>
    </tr>
    <tr>
        <td id="生死簿-No.12">
            <details class="bd-toggle"><summary aria-label="展開或收合"></summary></details>
            <BadendIcon :no="12">生死簿 No.12</BadendIcon>
        </td>
        <td>
            一刀兩斷
        </td>
        <td>
            你竟會分身。
        </td>
        <td>
            <li>初識<Girl3Icon>小梅</Girl3Icon>、<Girl3Icon>小梅</Girl3Icon>導覽劇情結束後，後續觸發崆峒戰隊戰鬥時戰敗。</li>
            <li><MarkdownWrapper>[劍閣到訪](/event/simple/3-01-2-劍閣到訪)</MarkdownWrapper>時，選擇👉「誰說你能全身而退」，觸發戰鐵飛龍落敗。</li>
        </td>
        <td class="bd-empty">
            -
        </td>
    </tr>
    <tr>
        <td id="生死簿-No.13">
            <details class="bd-toggle"><summary aria-label="展開或收合"></summary></details>
            <BadendIcon :no="13">生死簿 No.13</BadendIcon>
        </td>
        <td>
            謀財害命
        </td>
        <td>
            不單慘遭殺害，錢財也被洗劫一空。
        </td>
        <td>
            1. 崆峒派賭坊累積贏5000元觸發打劫事件時選擇不給錢，並在戰鬥時戰敗。<br>
            2. 崆峒派留學入玄宮門，小梅帶逛崆峒派在玄宮洞碰到魏菊時，選擇站到魏菊那邊，後續與玄宮弟子決鬥戰敗。(整個莫名其妙，疑似bug)<br>
            3. 青城留學線結尾，<MarkdownWrapper>[逃離青城](/event/simple/2-11-3-逃離青城)</MarkdownWrapper>時守夜遇山賊戰敗。<br>
        </td>
        <td class="bd-empty">
            -
        </td>
    </tr>
    <tr>
        <td id="生死簿-No.14">
            <details class="bd-toggle"><summary aria-label="展開或收合"></summary></details>
            <BadendIcon :no="14">生死簿 No.14</BadendIcon>
        </td>
        <td>
            活活打死
        </td>
        <td>
            比武過招，受傷在所難免，對方本來沒想取你性命，<br>
            但是你揍起來手感太好，不小心就多打了兩百多拳，<br>
            怎知你中途就沒氣了，不關我的事哇。
        </td>
        <td>
            崆峒派留學期間上賭博鬥技場被幹掉；<br>
            崆峒派留學期間休息與其他門派弟子打架戰敗
        </td>
        <td class="bd-empty">
            -
        </td>
    </tr>
    <tr>
        <td id="生死簿-No.15">
            <details class="bd-toggle"><summary aria-label="展開或收合"></summary></details>
            <BadendIcon :no="15">生死簿 No.15</BadendIcon>
        </td>
        <td>
            自食惡果
        </td>
        <td>
            一山不容二虎，飛天門只能有一個神仙下凡，<br>
            你來世向人吹噓可得謹慎說法。
        </td>
        <td>
            在崆峒派留學期間在飛天殿隨機觸發
        </td>
        <td class="bd-empty">
            -
        </td>
    </tr>
    <tr>
        <td id="生死簿-No.16">
            <details class="bd-toggle"><summary aria-label="展開或收合"></summary></details>
            <BadendIcon :no="16">生死簿 No.16</BadendIcon>
        </td>
        <td>
            被情敵殺死
        </td>
        <td>
            被忌妒若狂的情敵殺死。
        </td>
        <td>
            1.崆峒派留學期間跟<Girl3Icon>小梅</Girl3Icon>太要好，跟人決鬥戰敗<br>
            2.崆峒派留學期間初識<Girl6Icon>郁竹</Girl6Icon>，與奪魄弟子決鬥戰敗<br>
            3.崆峒派留學<MarkdownWrapper>[大鐵鋪遭竊](/event/simple/2-03-3-大鐵鋪遭竊#逮到王五)</MarkdownWrapper>事件時，
            選擇👉「追中間那個」，並擲骰【🎲≥50 抓到了】，對決落敗獲得。<br>
        </td>
        <td class="bd-empty">
            -
        </td>
    </tr>
    <tr>
        <td id="生死簿-No.17">
            <details class="bd-toggle"><summary aria-label="展開或收合"></summary></details>
            <BadendIcon :no="17">生死簿 No.17</BadendIcon>
        </td>
        <td>
            含冤莫白
        </td>
        <td>
            你死的不明不白，<br>
            直到瞑目都不知對方殺意何來。
        </td>
        <td>
            外出鬧市逛街，跟錦香宮人決鬥戰敗被殺死
        </td>
        <td class="bd-empty">
            -
        </td>
    </tr>
    <tr>
        <td id="生死簿-No.18">
            <details class="bd-toggle"><summary aria-label="展開或收合"></summary></details>
            <BadendIcon :no="18">生死簿 No.18</BadendIcon>
        </td>
        <td>
            被燙死
        </td>
        <td>
            你一時不慎，被人推倒在沸騰的熱水鍋中，<br>
            還因被點穴爬不起來，被活活燙死。
        </td>
        <td>
            茶肆打工隨機碰到客人鬧場，選擇對戰，決鬥戰敗
        </td>
        <td>
            真想加一句<MarkdownWrapper>||你變更成熟了||</MarkdownWrapper>
        </td>
    </tr>
    <tr>
        <td id="生死簿-No.19">
            <details class="bd-toggle"><summary aria-label="展開或收合"></summary></details>
            <BadendIcon :no="19">生死簿 No.19</BadendIcon>
        </td>
        <td>
            殺人滅口
        </td>
        <td>
            你撞見了不應被目擊的事件與人物，慘遭滅口。
        </td>
        <td>
            <li>
            🚩<MarkdownWrapper>[留學崆峒](/event/simple/2-02-1-留學討論)</MarkdownWrapper>。
            <MarkdownWrapper>[江陵決戰前夜](/event/simple/2-10-1-江陵決戰前夜)</MarkdownWrapper>時，
            未隨南宮橫出城，睡不著時選擇「打拳散心」。<br>
            滿足「心上人為<Girl3Icon>虞小梅</Girl3Icon>且🚩<MarkdownWrapper>[小梅送行](/event/simple/2-08-1-馳援南宮)</MarkdownWrapper>，或處世＜40」，<br>
            再滿足「未🚩<MarkdownWrapper>[收留葉氏兄妹](/event/simple/1-08-1-葉氏行蹤風波)</MarkdownWrapper>，
            且心相＞30，且虞小梅好感＜20，且無技能<MarkdownWrapper>[『思想戰』](/system/skill#思想戰)</MarkdownWrapper>」。<br>
            擲骰【🎲≥80 埋伏的女飛賊：「呃啊！」】，觸發對決後，在第5回合判定平手之前落敗。
            </li>
            <li>見<MarkdownWrapper>[破廟密謀](/event/simple/2-08-2-破廟密謀)</MarkdownWrapper>事件中，多個被殺結局。<br></li>
        </td>
        <td class="bd-empty">
            -
        </td>
    </tr>
    <tr>
        <td id="生死簿-No.20">
            <details class="bd-toggle"><summary aria-label="展開或收合"></summary></details>
            <BadendIcon :no="20">生死簿 No.20</BadendIcon>
        </td>
        <td>
            爆體而亡
        </td>
        <td>
            某種東西滿出來了。
        </td>
        <td>
            1. 江陵攻城事件，心上人是<Girl7Icon>魏菊</Girl7Icon>，王二壯叫陣時，轉盤骰到「不妙的人」，
            趙活會接第二掌，選擇接受<Girl7Icon>小菊</Girl7Icon>運功治療，
            轉盤骰到<80：爆體而亡(基本上限40，內力正向加值)。<br>
            2. 🚩<MarkdownWrapper>[拜師夏侯蘭](/event/simple/2-04-1-衣服遭竊)</MarkdownWrapper>，
            奪魄森林<MarkdownWrapper>[「助你收心」](/event/simple/2-04-1-助你收心)</MarkdownWrapper>事件中進入「蚊蟲練心」階段，
            再擲骰到【＜20 走火入魔】。<br>
            3. <MarkdownWrapper>[「雲裳結緣」](/event/simple/3-05-1-雲裳結緣)</MarkdownWrapper>的子事件
            <MarkdownWrapper>[「山道之戰」](/event/simple/3-05-1-山道之戰)</MarkdownWrapper>中，
            與鐵冠道人比內力時，擲骰到【🎲＜40 死】。<br>
        </td>
        <td class="bd-empty">
            -
        </td>
    </tr>
    <tr>
        <td id="生死簿-No.21">
            <details class="bd-toggle"><summary aria-label="展開或收合"></summary></details>
            <BadendIcon :no="21">生死簿 No.21</BadendIcon>
        </td>
        <td>
            山中法度
        </td>
        <td>
            你死於崆峒派不講理的規矩。
        </td>
        <td>
            江陵攻城事件，心上人要是<Girl7Icon>魏菊</Girl7Icon>，王二壯叫陣時，轉盤骰到「不妙的人」，趙活會接第二掌，選擇接受<Girl7Icon>小菊</Girl7Icon>運功治療，受傷運功療傷時骰子≧80(基本上限40，內力加值)，習得鐵琵琶功，後續事件選擇不當崆峒派弟子，決鬥戰敗。
        </td>
        <td>
            法度 = 規矩
        </td>
    </tr>
    <tr>
        <td id="生死簿-No.22">
            <details class="bd-toggle"><summary aria-label="展開或收合"></summary></details>
            <BadendIcon :no="22">生死簿 No.22</BadendIcon>
        </td>
        <td>
            亂戰中被踐踏而死
        </td>
        <td>
            你死就死，卻害人踩了你扭傷腳，好不缺德。
        </td>
        <td>
            目前版本無法取得
        </td>
        <td>
            好不缺德 = 好缺德，<br>
            不得不說作者落井下石功力真的高。
        </td>
    </tr>
    <tr>
        <td id="生死簿-No.23">
            <details class="bd-toggle"><summary aria-label="展開或收合"></summary></details>
            <BadendIcon :no="23">生死簿 No.23</BadendIcon>
        </td>
        <td>
            被公報私仇活活踩死
        </td>
        <td>
            平時就讓你好好做人了。
        </td>
        <td>
            Demo版練功塔相關事件，目前無法觸發。
        </td>
        <td>
            上聯：平時讓你好好做人<br>
            下聯：公報私仇活活踩死<br>
            橫批：叫你死性不改
        </td>
    </tr>
    <tr>
        <td id="生死簿-No.24">
            <details class="bd-toggle"><summary aria-label="展開或收合"></summary></details>
            <BadendIcon :no="24">生死簿 No.24</BadendIcon>
        </td>
        <td>
            <Girl3Icon>小梅</Girl3Icon>的千里追殺
        </td>
        <td>
            說到底，你最初就不應該得罪這個人的。
        </td>
        <td>
            Demo版練功塔相關事件，目前無法觸發。
        </td>
        <td>
            <Girl3Icon>小梅</Girl3Icon>是本遊戲瘋子擔當，<br>
            偶爾充當正常人。
        </td>
    </tr>
    <tr>
        <td id="生死簿-No.25">
            <details class="bd-toggle"><summary aria-label="展開或收合"></summary></details>
            <BadendIcon :no="25">生死簿 No.25</BadendIcon>
        </td>
        <td>
            假掰致死
        </td>
        <td>
            像那種彆腳的謊言，輕易出口可是要付出代價的。<br>
            性命誠可貴，但你的比較便宜。
        </td>
        <td>
            Demo版練功塔相關事件，目前無法觸發。
        </td>
        <td>
            <b>捏他：</b>匈牙利詩人裴多菲的詩句：「生命誠可貴，愛情價更高」。
        </td>
    </tr>
    <tr>
        <td id="生死簿-No.26">
            <details class="bd-toggle"><summary aria-label="展開或收合"></summary></details>
            <BadendIcon :no="26">生死簿 No.26</BadendIcon>
        </td>
        <td>
            被馬踩死
        </td>
        <td>
            被馬踩死
        </td>
        <td>
            留學崆峒派，江陵圍城結束後，<MarkdownWrapper>[歸途](/event/simple/2-10-1-江陵歸途)</MarkdownWrapper>在大地圖移動的落馬事件，骰到【🎲＜10 出人命了】
        </td>
        <td class="bd-empty">
            -
        </td>
    </tr>
    <tr>
        <td id="生死簿-No.27">
            <details class="bd-toggle"><summary aria-label="展開或收合"></summary></details>
            <BadendIcon :no="27">生死簿 No.27</BadendIcon>
        </td>
        <td>
            妨礙別人談戀愛被打死
        </td>
        <td>
            你迫使別人割捨了一段深摯感情，<br>
            難道還期待人家對你手下留情？
        </td>
        <td>
            第二年十二月下旬掌門好感＜30，二師兄好感≧30，選擇下山召集門人，第二位唐門女弟子，轉盤<80(決裂了)，於戰鬥中戰敗
        </td>
        <td class="bd-empty">
            -
        </td>
    </tr>
    <tr>
        <td id="生死簿-No.28">
            <details class="bd-toggle"><summary aria-label="展開或收合"></summary></details>
            <BadendIcon :no="28">生死簿 No.28</BadendIcon>
        </td>
        <td>
            被吵架情侶拳劍合璧打死
        </td>
        <td>
            打死了你之後，他們就和好了。
        </td>
        <td>
            第二年十二月下旬掌門好感＜30，選擇下山召集門人，第二位唐門女弟子，轉盤>=80，(名聲需<=19)
        </td>
        <td>
            <MarkdownWrapper>~~但你死了，~~你是一個好人</MarkdownWrapper>
        </td>
    </tr>
    <tr>
        <td id="生死簿-No.29">
            <details class="bd-toggle"><summary aria-label="展開或收合"></summary></details>
            <BadendIcon :no="29">生死簿 No.29</BadendIcon>
        </td>
        <td>
            被煉死
        </td>
        <td>
            你被投入爐中，活活煉死。<br>
            製成的丹藥投入江中餵魚。
        </td>
        <td>
            第二年十二月下旬掌門好感＜40，二師兄好感度≧30，選擇顧煉丹房，事件骰到「打開主爐看看！」
        </td>
        <td>
            <MarkdownWrapper>~~你沒有出舍利，~~</MarkdownWrapper><br>
            這可能屬於火化，可能也捏他屈原吧。<br>
            總之，煉出的丹藥也沒人敢吃，<MarkdownWrapper>~~沒有人愛你~~</MarkdownWrapper>
        </td>
    </tr>
    <tr>
        <td id="生死簿-No.30">
            <details class="bd-toggle"><summary aria-label="展開或收合"></summary></details>
            <BadendIcon :no="30">生死簿 No.30</BadendIcon>
        </td>
        <td>
            清理門戶
        </td>
        <td>
            你這唐門叛徒，死有餘辜。
        </td>
        <td>
            1. <MarkdownWrapper>[破廟密謀](/event/simple/2-08-2-破廟密謀)</MarkdownWrapper>事件中，選擇攻打唐門戰敗。<br>
            2. 第二年十二月下旬，廣州唐門來襲，背叛唐門（道德為壞人以下），並且被掌門或小師妹殺死
        </td>
        <td>
            <MarkdownWrapper>~~還好你生在一個唐老魔退隱的時代。~~</MarkdownWrapper>
        </td>
    </tr>
    <tr>
        <td id="生死簿-No.31">
            <details class="bd-toggle"><summary aria-label="展開或收合"></summary></details>
            <BadendIcon :no="31">生死簿 No.31</BadendIcon>
        </td>
        <td>
            鬥毆致死
        </td>
        <td>
            你與人當街鬥毆致死，屬於鬥殺，<br>
            情節較輕，又因江湖紛爭，<br>
            官府睜一隻眼閉一隻眼，所以犯人沒受懲罰，<br>
            打死了你這無名小卒，晚飯一樣吃得很香。
        </td>
        <td>
            第三年一月上旬，與大師兄下山，下山前往飛石幫的旅館觸發，在旅館選擇休息，與第一位路人俠戰鬥時戰敗
        </td>
        <td class="bd-empty">
            -
        </td>
    </tr>
    <tr>
        <td id="生死簿-No.32">
            <details class="bd-toggle"><summary aria-label="展開或收合"></summary></details>
            <BadendIcon :no="32">生死簿 No.32</BadendIcon>
        </td>
        <td>
            被雞腿殺死
        </td>
        <td>
            在高手眼裡，隨手一草一木都能當作克敵制勝的兵器，<br>
            何況是雞腿呢？你死去以後，被後人嘲笑了八百多年。
        </td>
        <td>
            第三年一月上旬，與大師兄下山，大師兄跟飛石幫主轉盤骰出「有點冒險的絕招」，回程在旅館選擇大師兄蠢蠢欲動(大師兄好感需≧40)，轉盤(需要<Girl8Icon>龍湘</Girl8Icon>好感≧20才有轉盤)
            骰出≧50「你：沒辦法，交給我吧」(基礎上限50，<Girl8Icon>龍湘</Girl8Icon>好感加值）。嘴力＜40被<Girl8Icon>龍湘</Girl8Icon>用雞腿捅死。<br>
        </td>
        <td>
            <MarkdownWrapper>宋朝末年八百多年後也差不多是~~西元2000年~~左右了。</MarkdownWrapper>
        </td>
    </tr>
    <tr>
        <td id="生死簿-No.33">
            <details class="bd-toggle"><summary aria-label="展開或收合"></summary></details>
            <BadendIcon :no="33">生死簿 No.33</BadendIcon>
        </td>
        <td>
            被<Girl8Icon>龍湘</Girl8Icon>誤殺
        </td>
        <td>
            <Girl8Icon>龍湘</Girl8Icon>作夢都想不到，你竟會接不住這劍。
        </td>
        <td>
            第三年一月上旬，與大師兄下山，在旅館選擇想要練功，與<Girl8Icon>龍湘</Girl8Icon>決鬥戰敗
        </td>
        <td class="bd-empty">
            -
        </td>
    </tr>
    <tr>
        <td id="生死簿-No.34">
            <details class="bd-toggle"><summary aria-label="展開或收合"></summary></details>
            <BadendIcon :no="34">生死簿 No.34</BadendIcon>
        </td>
        <td>
            爛死
        </td>
        <td>
            你武功實在太差，大師兄還以為你應付得來，<br>
            結果想救都來不及。
        </td>
        <td>
            第三年一月上旬，與大師兄下山，在大地圖遭遇戰鬥後死亡
        </td>
        <td>
            大師兄也是樂子人啊！
        </td>
    </tr>
    <tr>
        <td id="生死簿-No.35">
            <details class="bd-toggle"><summary aria-label="展開或收合"></summary></details>
            <BadendIcon :no="35">生死簿 No.35</BadendIcon>
        </td>
        <td>
            分身而死
        </td>
        <td>
            左邊歸<Girl3Icon>她</Girl3Icon>，右邊歸<Girl8Icon>她</Girl8Icon>。<br>
            大家都有，感情才不會散。
        </td>
        <td>
            第三年一月上旬，與大師兄下山，回山的時候被<Girl8Icon>龍湘</Girl8Icon>跟<Girl3Icon>小梅</Girl3Icon>左擁右抱(需要<Girl3Icon>小梅</Girl3Icon>入唐門、<Girl8Icon>龍湘</Girl8Icon>好感≧40，嘴力≧40)、的時候骰到兩人都不放手(需要體力≦60，否則不發生轉盤）。
        </td>
        <td>
            左右劃分依照玩家觀看劇情方向決定。
        </td>
    </tr>
    <tr>
        <td id="生死簿-No.36">
            <details class="bd-toggle"><summary aria-label="展開或收合"></summary></details>
            <BadendIcon :no="36">生死簿 No.36</BadendIcon>
        </td>
        <td>
            被憤怒的鐵匠槌死
        </td>
        <td>
            被憤怒的鐵匠槌死。
        </td>
        <td>
            <li>
            🚩<MarkdownWrapper>[留學崆峒](/event/simple/2-02-1-留學討論)</MarkdownWrapper>
            且🚩<MarkdownWrapper>[入飛天門](/event/simple/2-03-1-崆峒留學)</MarkdownWrapper>，<br>
            <Girl3Icon>虞小梅</Girl3Icon>好感≥30，
            第二年七月中旬自動觸發<MarkdownWrapper>[「惡霸虞小梅」](/event/simple/2-07-2-惡霸虞小梅)</MarkdownWrapper>。<br>
            事件中<MarkdownWrapper>[「翟老漢登場」](/event/simple/2-07-2-惡霸虞小梅#翟老漢登場)</MarkdownWrapper>後，
            擲骰到【🎲≥50 平常小梅】，觸發對決後落敗。
            </li>
            <li>第三年一月上旬，與大師兄下山，回城的時候與鐵匠決鬥戰敗。（需要<Girl3Icon>小梅</Girl3Icon>沒有加入唐門)</li>
        </td>
        <td class="bd-empty">
            -
        </td>
    </tr>
    <tr>
        <td id="生死簿-No.37">
            <details class="bd-toggle"><summary aria-label="展開或收合"></summary></details>
            <BadendIcon :no="37">生死簿 No.37</BadendIcon>
        </td>
        <td>
            被<Girl3Icon>女飛賊</Girl3Icon>埋伏刺殺
        </td>
        <td>
            被<Girl3Icon>女飛賊</Girl3Icon>埋伏刺殺。
        </td>
        <td>
            <Girl3Icon>小梅</Girl3Icon>沒有加入唐門(需<Girl3Icon>小梅</Girl3Icon>好感＜20)，和大師兄下山，回程遭遇金烏上人，轉盤骰到(<Girl3Icon>小梅</Girl3Icon>好感加值)：「打他旁邊的壞女人」，與女飛賊決鬥時戰敗
        </td>
        <td>
            女飛賊全遊戲只有一個人，你知我知，獨眼龍也知。
        </td>
    </tr>
    <tr>
        <td id="生死簿-No.38">
            <details class="bd-toggle"><summary aria-label="展開或收合"></summary></details>
            <BadendIcon :no="38">生死簿 No.38</BadendIcon>
        </td>
        <td>
            被<Girl3Icon>小梅</Girl3Icon>刺殺
        </td>
        <td>
            你不曾見過比<Girl3Icon>她</Girl3Icon>眼底更深的晦暗。
        </td>
        <td>
            留學崆峒派，第二年十月下旬<Girl3Icon>小梅</Girl3Icon>加入唐門(需要<Girl3Icon>小梅</Girl3Icon>好感≧20），在第三年一月上旬，與大師兄下山，回程遭遇金烏上人，轉盤骰到(<Girl3Icon>小梅</Girl3Icon>好感加值)：打他旁邊的壞女人，跟<Girl3Icon>小梅</Girl3Icon>決鬥時戰敗(<Girl3Icon>小梅</Girl3Icon>好感需＜45)
        </td>
        <td class="bd-empty">
            -
        </td>
    </tr>
    <tr>
        <td id="生死簿-No.39">
            <details class="bd-toggle"><summary aria-label="展開或收合"></summary></details>
            <BadendIcon :no="39">生死簿 No.39</BadendIcon>
        </td>
        <td>
            遭到連累而死
        </td>
        <td>
            今天本來不是你的死期，你只是受到波及。
        </td>
        <td>
            <li>
            🚩<MarkdownWrapper>[留學崆峒](/event/simple/2-02-1-留學討論)</MarkdownWrapper>，
            <MarkdownWrapper>[郁竹返家](/event/simple/2-04-2-郁竹返家)</MarkdownWrapper>的
            <MarkdownWrapper>[返家路程](/event/simple/2-04-2-返家路程)</MarkdownWrapper>時，
            隨機觸發<MarkdownWrapper>[「戰書生」](/event/simple/2-04-2-返家路程#遇公子熟人)</MarkdownWrapper>
            或<MarkdownWrapper>[「戰錦香弟子」](/event/simple/2-04-2-返家路程#遇錦香弟子)</MarkdownWrapper>並落敗。
            </li>
            <li><Girl3Icon>小梅</Girl3Icon>沒有加入唐門，在第三年一月下旬，沒與大師兄下山，幫大師兄療傷(條件見<MarkdownWrapper>[飛俠歸來](/event/detailed_description/4-02-2-飛俠歸來#待在唐門)</MarkdownWrapper>)，中途收功，敗給任何一位刺客或金烏上人</li>
        </td>
        <td class="bd-empty">
            -
        </td>
    </tr>
    <tr>
        <td id="生死簿-No.40">
            <details class="bd-toggle"><summary aria-label="展開或收合"></summary></details>
            <BadendIcon :no="40">生死簿 No.40</BadendIcon>
        </td>
        <td>
            人為財死
        </td>
        <td>
            一場因為金錢糾紛引發的兇殺案。
        </td>
        <td>
            <Girl0Icon>小師妹</Girl0Icon>出嫁事件中擲到半夜自然醒，出去和唐門弟子對話不斷勒索錢財，一直要到開戰，戰敗。
        </td>
        <td>
            低道德
        </td>
    </tr>
    <tr>
        <td id="生死簿-No.41">
            <details class="bd-toggle"><summary aria-label="展開或收合"></summary></details>
            <BadendIcon :no="41">生死簿 No.41</BadendIcon>
        </td>
        <td>
            遭人活活壓死
        </td>
        <td>
            唐門的重擔，你終究扛不起，你是一根被駱駝壓死的稻草。
        </td>
        <td>
            在<Girl0Icon>小師妹</Girl0Icon>比武招親事件中，選擇到屋頂上看比武(需要<MoodIcon :mood="'high'">高心相</MoodIcon>)，在屋頂被擠下去後轉盤骰到(＜35：被活活壓死(加值是體力，所以體力＜34才有可能達成)
        </td>
        <td>
            看熱鬧不錯，下次別看了。
        </td>
    </tr>
    <tr>
        <td id="生死簿-No.42">
            <details class="bd-toggle"><summary aria-label="展開或收合"></summary></details>
            <BadendIcon :no="42">生死簿 No.42</BadendIcon>
        </td>
        <td>
            喪家之犬的末路
        </td>
        <td>
            你沒有家。你很早以前就死了，殘喘至今的，<br>
            不過是一具沒有靈魂的軀殼罷了。
        </td>
        <td>
            比武招親當晚金烏上人來襲時，<Girl0Icon>小師妹</Girl0Icon>同行下山，且葉雲舟或瑞笙同行下山，選擇圍毆，輸掉團戰。<br>
            • 小師妹同行方法: 心上人唐默鈴，且唐默鈴好感≥50。<br>
            • 葉雲舟同行方法: 有<MarkdownWrapper>[收留葉氏兄妹](/event/simple/1-08-1-葉氏行蹤風波)</MarkdownWrapper>、曾<MarkdownWrapper>[留學青城](/event/simple/2-08-2-唐門迎敵)</MarkdownWrapper>。
            <MarkdownWrapper>[葉氏兄妹離去](/event/simple/3-01-1-葉氏兄妹離去)</MarkdownWrapper>時，讓他們留下。
            <MarkdownWrapper>[比武招親](/event/simple/3-05-1-師妹招親前半)</MarkdownWrapper>前，將心上人改為唐默鈴，或葉雲裳好感＜50。<br>
            • 瑞笙同行方法: 小師妹同行，且曾在<MarkdownWrapper>[崆峒季試](/event/simple/2-05-3-崆峒季試)</MarkdownWrapper>與瑞笙打成平手，並稱「生活雙俠」。<br>
        </td>
        <td>
            光看這描述還以為走到了Normal End去了。
        </td>
    </tr>
    <tr>
        <td id="生死簿-No.43">
            <details class="bd-toggle"><summary aria-label="展開或收合"></summary></details>
            <BadendIcon :no="43">生死簿 No.43</BadendIcon>
        </td>
        <td>
            惡貫滿盈
        </td>
        <td>
            你半生行惡，不是不報，你的時候已到了。
        </td>
        <td>
            1. <Girl0Icon>小師妹</Girl0Icon>比武招親事件，出現選項，選擇「群毆」戰敗。<br>
            2. <MarkdownWrapper>[破廟密謀](/event/simple/2-08-2-破廟密謀)</MarkdownWrapper>事件中，選擇跑路、戰勝、道德<40。<br>
        </td>
        <td>
            <b>捏他：</b>元-佚名《來生債》<br>
            道德為壞人以下且沒拜師<Girl5Icon>夏侯蘭</Girl5Icon>
        </td>
    </tr>
    <tr>
        <td id="生死簿-No.44">
            <details class="bd-toggle"><summary aria-label="展開或收合"></summary></details>
            <BadendIcon :no="44">生死簿 No.44</BadendIcon>
        </td>
        <td>
            逃跑失敗被處決
        </td>
        <td>
            逃跑失敗被處決。
        </td>
        <td>
            <Girl0Icon>小師妹</Girl0Icon>比武招親時，選項選擇「群毆」勝利，追擊戰與第二位飛天弟子或第三位奪魄弟子決鬥戰敗 + 逃跑失敗。<br>
            ※留學崆峒派並加入飛天或奪魄門，對應門派弟子的決鬥會跳過。<br>
            ※同行下山的人數2人以上時，會跳過第二場飛天弟子決鬥，同行3人(小師妹、葉雲舟、瑞笙)時，連第三場奪魄弟子決鬥都會跳過。<br>
        </td>
        <td>
            此死法一般見於戰場上。<br>
        </td>
    </tr>
    <tr>
        <td id="生死簿-No.45">
            <details class="bd-toggle"><summary aria-label="展開或收合"></summary></details>
            <BadendIcon :no="45">生死簿 No.45</BadendIcon>
        </td>
        <td>
            江湖仇殺令．崆峒
        </td>
        <td>
            你這崆峒之敵終於惡貫滿盈，伏誅而死。
        </td>
        <td>
            有鐵琵琶功且不為崆峒弟子的狀態下，<Girl0Icon>小師妹</Girl0Icon>比武招親時，選項選擇「群毆」，追擊戰在第四關與玄功護法鞠冬音戰敗。
        </td>
        <td>
            我們考慮一下伏誅(崆峒四姝)，是不是挺爽的。
        </td>
    </tr>
    <tr>
        <td id="生死簿-No.46">
            <details class="bd-toggle"><summary aria-label="展開或收合"></summary></details>
            <BadendIcon :no="46">生死簿 No.46</BadendIcon>
        </td>
        <td>
            恐懼而死
        </td>
        <td>
            你沒能戰勝內心的恐懼，<br>
            任由那不真實的幻影無邊無際擴散，<br>
            令你無法喘息，最終被掐停了呼吸。
        </td>
        <td>
            <Girl0Icon>小師妹</Girl0Icon>比武招親下山事件<MarkdownWrapper>[對決金烏](/event/simple/3-05-1-對決金烏)</MarkdownWrapper>時，符合以下流程:<br>
            1. 沒有額外同伴(目前可有小師妹、葉雲舟同行，腳本中尚有瑞笙同行可能)<br>
            2. 對決金烏首戰戰敗，或戰勝且🚩「未<MarkdownWrapper>[[金烏上人之死#見過金烏詐死|見過金烏假死]]</MarkdownWrapper>」且擲骰結果【🎲＜90 被偷襲】<br>
            3. 再戰金烏需落敗，觸發選項:<br>
            4. 選擇👉「認輸」，或選擇👉「戰你娘親」後三次擲骰至少有一次【🎲＜50 認輸】<br>
        </td>
        <td>
            簡稱嚇死
        </td>
    </tr>
    <tr>
        <td id="生死簿-No.47">
            <details class="bd-toggle"><summary aria-label="展開或收合"></summary></details>
            <BadendIcon :no="47">生死簿 No.47</BadendIcon>
        </td>
        <td>
            為虎作倀
        </td>
        <td>
            多行不義必自斃，沒點本事，連壞人都沒得當。
        </td>
        <td>
            初識<Girl8Icon>龍湘</Girl8Icon>事件(抓雞事件)，選烤雞後得知是渣男，幫助渣男打全真道士時戰敗
        </td>
        <td>
            <b>捏他：</b>《左傳。 隱公元年》
        </td>
    </tr>
    <tr>
        <td id="生死簿-No.48">
            <details class="bd-toggle"><summary aria-label="展開或收合"></summary></details>
            <BadendIcon :no="48">生死簿 No.48</BadendIcon>
        </td>
        <td>
            捲入別人的恩怨而死
        </td>
        <td>
            本來不關你的事，你自找的。
        </td>
        <td>
            初識<Girl8Icon>龍湘</Girl8Icon>事件(抓雞事件)，選不烤雞，幫渣男女與全真道士戰鬥時戰敗
        </td>
        <td class="bd-empty">
            -
        </td>
    </tr>
    <tr>
        <td id="生死簿-No.49">
            <details class="bd-toggle"><summary aria-label="展開或收合"></summary></details>
            <BadendIcon :no="49">生死簿 No.49</BadendIcon>
        </td>
        <td>
            <Girl4Icon>上官螢</Girl4Icon>的制裁
        </td>
        <td>
            <Girl4Icon>這位姑娘</Girl4Icon>氣急敗壞，將你一陣狂毆，<br>
            豈料打著打著你就不會動了。
        </td>
        <td>
            開發出彼岸仙香再繼續開發成鳥水仙，
            在<Girl4Icon>上官螢</Girl4Icon>唐門送禮事件（門派資產≧-9000 or 不留學二年四月中強制觸發)，
            選擇焚香，選擇威脅，與上官螢決鬥戰敗並戰敗。<br>
        </td>
        <td class="bd-empty">
            -
        </td>
    </tr>
    <tr>
        <td id="生死簿-No.50">
            <details class="bd-toggle"><summary aria-label="展開或收合"></summary></details>
            <BadendIcon :no="50">生死簿 No.50</BadendIcon>
        </td>
        <td>
            被下馬威隨手殺死
        </td>
        <td>
            庸俗的壞人要給下馬威，經常隨手殺幾個嘍囉路人，<br>
            以此彰顯自己心狠手辣。於是你被殺了。
        </td>
        <td>
            四師兄買牛事件中救過葉家兄妹(否則後面選項無法選擇上樓)、江湖傳聞後，下山觸發武林人士圍堵葉家兄妹事件，選擇上樓，打路人戰敗
        </td>
        <td class="bd-empty">
            -
        </td>
    </tr>
    <tr>
        <td id="生死簿-No.51">
            <details class="bd-toggle"><summary aria-label="展開或收合"></summary></details>
            <BadendIcon :no="51">生死簿 No.51</BadendIcon>
        </td>
        <td>
            點蒼劍下亡魂
        </td>
        <td>
            你該知道點蒼唐門素有舊仇，既然刀劍相向，<br>
            拿命為人新添一筆劍下功業，應屬無怨無尤。
        </td>
        <td>
            1.聽到關於葉家兄妹的江湖傳聞後，下山在客棧發生葉家兄妹事件，選擇上樓或在樓下等，後續與點蒼弟子決鬥時戰敗。<br>
            ※四師兄買牛事件就算不幫忙買藥救<Girl2Icon>葉雲裳</Girl2Icon>也能發生，此時會變成第一次見到葉家兄妹，但是<Girl2Icon>葉雲裳</Girl2Icon>會直接叫阿活為趙哥哥。疑似存在bug。<br>
            2.<MarkdownWrapper>[「前往武林大會」](/event/simple/3-09-1-前往武林大會)</MarkdownWrapper>旅途前半，隨機<MarkdownWrapper>[遭遇點蒼派](/event/simple/3-09-1-遭遇點蒼派)</MarkdownWrapper>，沒有🚩<MarkdownWrapper>[宋悲同行](/event/simple/3-09-1-遭遇官兵)</MarkdownWrapper>時出現選項，選擇「挑選代表，一對一切磋」，決鬥戰敗。
        </td>
        <td class="bd-empty">
            -
        </td>
    </tr>
    <tr>
        <td id="生死簿-No.52">
            <details class="bd-toggle"><summary aria-label="展開或收合"></summary></details>
            <BadendIcon :no="52">生死簿 No.52</BadendIcon>
        </td>
        <td>
            自盡死
        </td>
        <td>
            生命誠可貴，你怎麽會有這種瘋狂的想法？
        </td>
        <td>
            不留學，離開唐門遇到龍淵與千面人魔時，選擇同時對戰二人。
        </td>
        <td>
            <b>捏他：</b>匈牙利詩人裴多菲的詩句：「生命誠可貴，愛情價更高」。<br>
            你真對不起<Girl8Icon>你湘姊</Girl8Icon>
        </td>
    </tr>
    <tr>
        <td id="生死簿-No.53">
            <details class="bd-toggle"><summary aria-label="展開或收合"></summary></details>
            <BadendIcon :no="53">生死簿 No.53</BadendIcon>
        </td>
        <td>
            高手過招被波及而死
        </td>
        <td>
            你就像那些不經打的家具一樣脆弱不堪，<br>
            碰你兩下就四分五裂。
        </td>
        <td>
            1. <MarkdownWrapper>[抓公差](/event/simple/1-09-2-四師兄抓公差)</MarkdownWrapper>事件: 大師兄vs龍湘時戰敗。<br>
            2. <MarkdownWrapper>[和尚與乞丐](/event/simple/1-08-3-丐幫與嵩山打架)</MarkdownWrapper>事件，下山和尚VS乞丐混戰打完，轉盤骰到「你的戰敗」。<br>
            3. 破廟初遇<Girl8Icon>龍湘</Girl8Icon>事件未達成互稱姊弟，後續與<Girl8Icon>龍湘</Girl8Icon>決鬥戰敗。<br>
            4. 不留學客棧線，離開唐門遇到龍淵與千面人魔時，與龍淵或千面人魔其中一人決鬥戰敗。<br>
            5. 青城留學線，<MarkdownWrapper>[趙逵上山](/event/simple/2-11-3-趙逵上山)</MarkdownWrapper>時道德＞40被趙逵留住，且趙逵、鄒博對掌時選擇👉「動」，再擲骰到【🎲≥70 突破被封穴道】。<br>
        </td>
        <td>
            這結局額外文字描述同樣適用於<br>
            使用<SpecialItemIcon :no="2003">小竹搥背卷</SpecialItemIcon>
        </td>
    </tr>
    <tr>
        <td id="生死簿-No.54">
            <details class="bd-toggle"><summary aria-label="展開或收合"></summary></details>
            <BadendIcon :no="54">生死簿 No.54</BadendIcon>
        </td>
        <td>
            蒙古大夫你
        </td>
        <td>
            大夫囑咐你靜養可不是說笑的，<br>
            你非要自創一套說詞在那邊亂動，<br>
            這下可好，你永遠不必動了。
        </td>
        <td>
            在千人面事件燒客棧後選擇不靜養
        </td>
        <td>
            動得很好，下次別動了。
        </td>
    </tr>
    <tr>
        <td id="生死簿-No.55">
            <details class="bd-toggle"><summary aria-label="展開或收合"></summary></details>
            <BadendIcon :no="55">生死簿 No.55</BadendIcon>
        </td>
        <td>
            被太陽曬死
        </td>
        <td>
            二師兄研發的血毒令你死於陽光直曬。<br>
            後世稱其此狀為<MarkdownWrapper>[紫質症](https://zh.wikipedia.org/zh-tw/%E7%B4%AB%E8%B3%AA%E7%97%87)。</MarkdownWrapper>
        </td>
        <td>
            有收留葉家兄妹，不留學，<Girl0Icon>小師妹</Girl0Icon>跟<Girl2Icon>葉雲裳</Girl2Icon>下山找趙活時，道德壞人以下，選擇綁架，選擇逃出監牢。(目前版本無法綁架)
        </td>
        <td class="bd-empty">
            -
        </td>
    </tr>
    <tr>
        <td id="生死簿-No.56">
            <details class="bd-toggle"><summary aria-label="展開或收合"></summary></details>
            <BadendIcon :no="56">生死簿 No.56</BadendIcon>
        </td>
        <td>
            被海盜餵魚死
        </td>
        <td>
            魚若有靈必很怒：<br>
            「不要什麽垃圾都往海裡倒！」
        </td>
        <td>
            沒有收留葉家兄妹，不留學，<Girl0Icon>小師妹</Girl0Icon>下山找趙活時，道德壞人以下，選擇綁架，決鬥戰敗。(目前版本無法綁架)
        </td>
        <td>
            很直接<MarkdownWrapper>~~，你是垃圾~~</MarkdownWrapper>。
        </td>
    </tr>
    <tr>
        <td id="生死簿-No.57">
            <details class="bd-toggle"><summary aria-label="展開或收合"></summary></details>
            <BadendIcon :no="57">生死簿 No.57</BadendIcon>
        </td>
        <td>
            被雷劈死
        </td>
        <td>
            你以為你贏了，其實你是輸家。
        </td>
        <td>
            沒有收留葉家兄妹，不留學，<Girl0Icon>小師妹</Girl0Icon>下山找趙活時，道德壞人以下，選擇綁架，決鬥戰勝。(目前版本無法綁架)
        </td>
        <td>
            小知識：<MarkdownWrapper>~~人一生最多可以被雷劈七次。by **羅伊·克利夫蘭·沙利文**~~</MarkdownWrapper>
        </td>
    </tr>
    <tr>
        <td id="生死簿-No.58">
            <details class="bd-toggle"><summary aria-label="展開或收合"></summary></details>
            <BadendIcon :no="58">生死簿 No.58</BadendIcon>
        </td>
        <td>
            咎由自取
        </td>
        <td>
            身為反派應該有自覺，<br>
            自己撞在正派人士手裡，無異於送頭。
        </td>
        <td>
            沒去留學，回到唐門後，選擇離開唐門，轉盤轉道改投別派，與峨嵋弟子戰鬥時戰敗
        </td>
        <td>
            <b>捏他：</b>送頭(送人頭)：在某些遊戲中，對角色造成最後一擊可以獲得大量的金幣收益，稱之為「人頭」
        </td>
    </tr>
    <tr>
        <td id="生死簿-No.59">
            <details class="bd-toggle"><summary aria-label="展開或收合"></summary></details>
            <BadendIcon :no="59">生死簿 No.59</BadendIcon>
        </td>
        <td>
            命如草芥
        </td>
        <td>
            你失去的只是一條命，<br>
            別的英雄少年失去的可是他的腳趾甲啊！<br>
            就算他腳趾甲跟你無關，你也不能這麼自私博取關注啊！
        </td>
        <td>
            沒去留學，回到唐門後，選擇離開唐門，轉盤轉道改投別派，與峨嵋弟子戰鬥時戰勝
        </td>
        <td class="bd-empty">
            -
        </td>
    </tr>
    <tr>
        <td id="生死簿-No.60">
            <details class="bd-toggle"><summary aria-label="展開或收合"></summary></details>
            <BadendIcon :no="60">生死簿 No.60</BadendIcon>
        </td>
        <td>
            被誤殺而死
        </td>
        <td>
            比武過招本就有風險，<br>
            人一激動起來，就很難拿捏分寸，<br>
            不小心多打了兩百多拳，請多擔待一下。
        </td>
        <td>
            崆峒季試第三場打輸狂犬，轉盤骰到大失敗。
        </td>
        <td>
            <MarkdownWrapper>~~比武過招有風險，開打前請詳閱公開說明書。~~</MarkdownWrapper>
        </td>
    </tr>
    <tr>
        <td id="生死簿-No.61">
            <details class="bd-toggle"><summary aria-label="展開或收合"></summary></details>
            <BadendIcon :no="61">生死簿 No.61</BadendIcon>
        </td>
        <td>
            被盜版逼到沒有活路
        </td>
        <td>
            你很努力，吃足苦頭活到今天。<br>
            但假貨根本不在意你感受，他弄死了你，<br>
            代替你享受你應得的福報。
        </td>
        <td>
            晁和事件任一戰鬥失敗
        </td>
        <td>
            在此呼籲大家有能力都應該支持正版。<br>
            拜託了，你也想看新劇情對吧？
        </td>
    </tr>
    <tr>
        <td id="生死簿-No.62">
            <details class="bd-toggle"><summary aria-label="展開或收合"></summary></details>
            <BadendIcon :no="62">生死簿 No.62</BadendIcon>
        </td>
        <td>
            食物中毒死
        </td>
        <td>
            唐門弟子服毒練功稀鬆平常，<br>
            普通毒物嚐著至多就味兒嗆點，<br>
            然而這鍋不是普通毒物。
        </td>
        <td>
            晁和在唐門時，伙房隨機觸發請客事件，選擇繼續煮飯且擲骰結果為大失敗，然後選擇吃殺人料理
        </td>
        <td>
            晁和因黑暗料理擊殺了趙活，Exp + 100
        </td>
    </tr>
    <tr>
        <td id="生死簿-No.63">
            <details class="bd-toggle"><summary aria-label="展開或收合"></summary></details>
            <BadendIcon :no="63">生死簿 No.63</BadendIcon>
        </td>
        <td>
            累死
        </td>
        <td>
            人力有時窮盡，你該掂量掂量自己的餘力。
        </td>
        <td>
            心上人要是<Girl0Icon>小師妹</Girl0Icon>，在<Girl0Icon>小師妹</Girl0Icon>比武招親時，帶著<Girl0Icon>小師妹</Girl0Icon>打金烏上人時戰敗，之後回去路上回憶選擇<Girl0Icon>小師妹</Girl0Icon>，不甘心，之後師弟出來攔截戰鬥時戰敗
        </td>
        <td class="bd-empty">
            -
        </td>
    </tr>
    <tr>
        <td id="生死簿-No.64">
            <details class="bd-toggle"><summary aria-label="展開或收合"></summary></details>
            <BadendIcon :no="64">生死簿 No.64</BadendIcon>
        </td>
        <td>
            捉拿江洋大盜被反殺
        </td>
        <td>
            殺了你之後，江洋大盜的懸賞金攀至新高峰，<br>
            然而這並不是什麼值得誇耀的事，又不是嫌命太長。
        </td>
        <td class="bd-empty">
            -
        </td>
        <td>
            <b>捏他：</b>《航海王》隨著劇情推進，賞金逐漸膨脹。
        </td>
    </tr>
    <tr>
        <td id="生死簿-No.65">
            <details class="bd-toggle"><summary aria-label="展開或收合"></summary></details>
            <BadendIcon :no="65">生死簿 No.65</BadendIcon>
        </td>
        <td>
            出身未捷身先死
        </td>
        <td>
            你判斷失誤，帶著師兄弟全軍覆沒於道中。
        </td>
        <td>
            <MarkdownWrapper>[前往武林大會](/event/simple/3-09-1-前往武林大會)</MarkdownWrapper>時，隨機遭遇<MarkdownWrapper>[地獄道](/event/simple/3-09-1-地獄道攔路)</MarkdownWrapper>或<MarkdownWrapper>[餓鬼道](/event/simple/3-09-1-餓鬼道攔路)</MarkdownWrapper>時，沒有🚩<MarkdownWrapper>[宋悲同行](/event/simple/3-09-1-遭遇官兵)</MarkdownWrapper>會出現選項，選擇「全力迎戰」，混戰戰敗。<br>
        </td>
        <td>
            <b>捏他：</b>出自杜甫 《蜀相》，描述出師伐魏未捷而病亡軍中。<br>
            唐門也在蜀中，這是巧合嗎？<br>
            我不這麼認為
        </td>
    </tr>
    <tr>
        <td id="生死簿-No.66">
            <details class="bd-toggle"><summary aria-label="展開或收合"></summary></details>
            <BadendIcon :no="66">生死簿 No.66</BadendIcon>
        </td>
        <td>
            被道士當妖怪誤殺
        </td>
        <td>
            何方妖孽，納命來！<br>
            什麼，是人？媽的，這下糟了。
        </td>
        <td>
            1. <MarkdownWrapper>[前往武林大會](/event/simple/3-09-1-前往武林大會)</MarkdownWrapper>旅途後半，隨機<MarkdownWrapper>[遭遇全真教](/event/simple/3-09-1-遭遇全真教)</MarkdownWrapper>，沒有🚩<MarkdownWrapper>[宋悲同行](/event/simple/3-09-1-遭遇官兵)</MarkdownWrapper>且門派規模＜3會出現選項，選擇「竟敢瞧不起唐門，欠揍！」，與全真長老決鬥敗戰。<br>
            2. 青城線中，選擇上清宮-道士下山，有機會遇到決鬥事件，戰敗即可。
        </td>
        <td>
            足以表現道士的心境，劫後餘生。<br>
            劫後是你，餘生是道士。
        </td>
    </tr>
    <tr>
        <td id="生死簿-No.67">
            <details class="bd-toggle"><summary aria-label="展開或收合"></summary></details>
            <BadendIcon :no="67">生死簿 No.67</BadendIcon>
        </td>
        <td>
            含恨而死
        </td>
        <td>
            不是所有的冤屈都能雪洗，人間總是不公平。
        </td>
        <td>
            拜<Girl5Icon>夏侯蘭</Girl5Icon>為師，<Girl0Icon>小師妹</Girl0Icon>比武招親圍毆戰役輸，<Girl5Icon>夏侯蘭</Girl5Icon>帶你殺上崆峒，與金烏上人戰鬥時戰敗。
        </td>
        <td class="bd-empty">
            -
        </td>
    </tr>
    <tr>
        <td id="生死簿-No.68">
            <details class="bd-toggle"><summary aria-label="展開或收合"></summary></details>
            <BadendIcon :no="68">生死簿 No.68</BadendIcon>
        </td>
        <td>
            被揍死
        </td>
        <td>
            被揍死。
        </td>
        <td>
            1. 組成西武林盟，<Girl5Icon>夏侯蘭</Girl5Icon>結緣，武林大會沒支援錦香宮(武林大會上不能收留<Girl8Icon>龍湘</Girl8Icon>，否則強制支援錦香宮)，
            丹霞子沒加入唐門(不能派四師兄向崆峒派求援且失敗)，
            並在唐門圍攻戰中，選擇出擊，之後在萬里鵬程使用音波功時選擇「緊閉大門」，內力≧20＆性情≧20(否則觸發<BadendIcon :no="84">生死簿84-「被嚇死」</BadendIcon>)，發生<Girl5Icon>夏侯蘭</Girl5Icon>出擊，與萬里鵬程戰鬥時戰敗。<br>
            2. 破廟線，防守伙房戰敗可觸發
        </td>
        <td>
            活俠傳中防禦功能稱為『備揍』，<br>
            被揍死還是頭一次見到。
        </td>
    </tr>
    <tr>
        <td id="生死簿-No.69">
            <details class="bd-toggle"><summary aria-label="展開或收合"></summary></details>
            <BadendIcon :no="69">生死簿 No.69</BadendIcon>
        </td>
        <td>
            自找死路
        </td>
        <td>
            你自找的，但起碼你有一飽眼福啊。
        </td>
        <td>
            溫泉偷窺
        </td>
        <td>
            能不能就一飽眼福多說幾句？<br>
            我好想知道誒
        </td>
    </tr>
    <tr>
        <td id="生死簿-No.70">
            <details class="bd-toggle"><summary aria-label="展開或收合"></summary></details>
            <BadendIcon :no="70">生死簿 No.70</BadendIcon>
        </td>
        <td>
            溺死
        </td>
        <td>
            你變得皺巴巴的。
        </td>
        <td>
            溫泉觸發
        </td>
        <td class="bd-empty">
            -
        </td>
    </tr>
    <tr>
        <td id="生死簿-No.71">
            <details class="bd-toggle"><summary aria-label="展開或收合"></summary></details>
            <BadendIcon :no="71">生死簿 No.71</BadendIcon>
        </td>
        <td>
            眼睛睜睜看你死
        </td>
        <td>
            <Girl5Icon>夏侯蘭</Girl5Icon>冷眼看你犯蠢自殺，<br>
            她可不想承認自己教過你這麼個愚蠢又丟人的弟子。
        </td>
        <td>
            <Girl5Icon>夏侯蘭</Girl5Icon>線，在前往雪山時遇到盜匪，與盜匪戰鬥時戰敗
        </td>
        <td>
            <Girl5Icon>師傅</Girl5Icon>真絕，你真爛。
        </td>
    </tr>
    <tr>
        <td id="生死簿-No.72">
            <details class="bd-toggle"><summary aria-label="展開或收合"></summary></details>
            <BadendIcon :no="72">生死簿 No.72</BadendIcon>
        </td>
        <td>
            被豬拱死
        </td>
        <td>
            山豬把你給活活撞死了。
        </td>
        <td>
            1. <Girl5Icon>夏侯蘭</Girl5Icon>線，在雪山派找吃的時候骰到豬，與豬戰鬥時戰敗<br>
            2. 破廟線<MarkdownWrapper>[「唐門報信」](/event/simple/2-08-2-唐門報信)</MarkdownWrapper>事件中，遭遇野豬戰敗。<br>
            3. 青城留學，常風觀散步遇到野豬，對決戰敗。<br>
            4. 青城留學結尾，<MarkdownWrapper>[逃離青城](/event/simple/2-11-3-逃離青城)</MarkdownWrapper>時擲骰到「森林之怒」攔路，對決落敗。<br>
        </td>
        <td class="bd-empty">
            -
        </td>
    </tr>
    <tr>
        <td id="生死簿-No.73">
            <details class="bd-toggle"><summary aria-label="展開或收合"></summary></details>
            <BadendIcon :no="73">生死簿 No.73</BadendIcon>
        </td>
        <td>
            小菜之死
        </td>
        <td>
            你只是一碟小菜，而且賣相很差。
        </td>
        <td>
            1. <Girl5Icon>夏侯蘭</Girl5Icon>線，選擇自請與第三香戰鬥時戰敗，需要心上人為<Girl5Icon>夏侯蘭</Girl5Icon>。<br>
            2. 破廟線<MarkdownWrapper>[「唐門報信」](/event/simple/2-08-2-唐門報信)</MarkdownWrapper>事件中，遭遇山賊戰敗。<br>
        </td>
        <td>
            不知所云
        </td>
    </tr>
    <tr>
        <td id="生死簿-No.74">
            <details class="bd-toggle"><summary aria-label="展開或收合"></summary></details>
            <BadendIcon :no="74">生死簿 No.74</BadendIcon>
        </td>
        <td>
            與花合葬
        </td>
        <td>
            <Girl5Icon>夏侯蘭</Girl5Icon>抱著你的屍身，低聲淺唱搖籃曲。<br>
            將你放入墓穴，自己也跳了進去，與雪山先烈合葬。
        </td>
        <td>
            成功抵抗<Girl5Icon>夏侯蘭</Girl5Icon>傳遞內力，在之後與<Girl5Icon>夏侯蘭</Girl5Icon>戰鬥時戰敗
        </td>
        <td>
            淒美的愛情故事，<MarkdownWrapper>~~師傅我愛你~~</MarkdownWrapper>
        </td>
    </tr>
    <tr>
        <td id="生死簿-No.75">
            <details class="bd-toggle"><summary aria-label="展開或收合"></summary></details>
            <BadendIcon :no="75">生死簿 No.75</BadendIcon>
        </td>
        <td>
            隨便死
        </td>
        <td>
            <Girl5Icon>夏侯蘭</Girl5Icon>殺光了敵人，轉頭才發現你死在地上。
        </td>
        <td>
            現版本無法完成。
        </td>
        <td class="bd-empty">
            -
        </td>
    </tr>
    <tr>
        <td id="生死簿-No.76">
            <details class="bd-toggle"><summary aria-label="展開或收合"></summary></details>
            <BadendIcon :no="76">生死簿 No.76</BadendIcon>
        </td>
        <td>
            找死
        </td>
        <td>
            被你找到了。
        </td>
        <td>
            1. <MarkdownWrapper>[溫夫人託付](/event/simple/3-10-2-溫夫人託付)</MarkdownWrapper>時，第二問選擇👉「狗屁不通」(需要修養＜40、性情＞60)，之後選擇👉「賴著不走」，與溫夫人決鬥，勝敗皆會進入。<br>
            2. 破廟線，夜襲唐門中，反覆選擇防守弟子房。
        </td>
        <td>
            恭喜你找到了喔。
        </td>
    </tr>
    <tr>
        <td id="生死簿-No.77">
            <details class="bd-toggle"><summary aria-label="展開或收合"></summary></details>
            <BadendIcon :no="77">生死簿 No.77</BadendIcon>
        </td>
        <td>
            看不順眼被殺
        </td>
        <td>
            沒啥深仇大恨，不過你長得礙眼，<br>
            所以人家不想讓你活了。
        </td>
        <td>
            曾在🚩崆峒地牢救小梅(v1.0.5000.13尚未解鎖)。<MarkdownWrapper>[參觀錦香宮](/event/simple/3-09-3-參觀錦香宮)</MarkdownWrapper>時嚮導人選【🎲＜35 畫中仙】。
            <MarkdownWrapper>[錦香宮自由行動](/event/simple/3-09-3-錦香宮事件集)</MarkdownWrapper>時選擇<MarkdownWrapper>[挑戰畫中仙](/event/simple/3-09-3-挑戰畫中仙)</MarkdownWrapper>，
            且挑戰人選【🎲≥60 我來】，觸發戰畫中仙後落敗進入。
        </td>
        <td>
            這一般是RPG中怪物的下場，<br>
            特別嘲諷。
        </td>
    </tr>
    <tr>
        <td id="生死簿-No.78">
            <details class="bd-toggle"><summary aria-label="展開或收合"></summary></details>
            <BadendIcon :no="78">生死簿 No.78</BadendIcon>
        </td>
        <td>
            莽撞而死
        </td>
        <td>
            你喪生在上官隼刀下，隨你而來的師弟妹們，<br>
            一個也沒能活著生離風雨山。
        </td>
        <td>
            武林大會上，有🚩挑戰上官隼(多條途徑，見<MarkdownWrapper>[上官對策](/event/simple/3-10-2-上官對策)</MarkdownWrapper>)，與上官隼對決落敗，滿足「宋悲好感＜20，且道德＜40，且門派規模＜3」，被上官隼殺死。
        </td>
        <td>
            出擊部隊全滅，太慘了。
        </td>
    </tr>
    <tr>
        <td id="生死簿-No.79">
            <details class="bd-toggle"><summary aria-label="展開或收合"></summary></details>
            <BadendIcon :no="79">生死簿 No.79</BadendIcon>
        </td>
        <td>
            天地無聲
        </td>
        <td>
            軟弱的正義發不出任何聲響，<br>
            你的控訴被喧囂掩沒，深埋塵埃之下。
        </td>
        <td>
            武林大會上<MarkdownWrapper>[支持錦香宮](/event/simple/3-10-2-唐門抉擇)</MarkdownWrapper>，團戰輸贏不重要，後續決鬥敗給上官隼或南宮深。<br>
            <br>
            武林大會上支持錦香宮條件(擇一)：<br>
            1. <Girl8Icon>龍湘</Girl8Icon>好感≧30，並選擇「不顧旁人冷眼收留龍湘」。<br>
            2. 不符條件1，則需🚩可支持錦香宮(條件見<MarkdownWrapper>[唐門抉擇](/event/simple/3-10-2-唐門抉擇#條件判定)</MarkdownWrapper>)，並選擇「支持錦香宮」。<br>
        </td>
        <td>
            <b>捏他：</b><Girl0Icon>小師妹</Girl0Icon>的標誌性武功為「天地無聲勢」。
        </td>
    </tr>
    <tr>
        <td id="生死簿-No.80">
            <details class="bd-toggle"><summary aria-label="展開或收合"></summary></details>
            <BadendIcon :no="80">生死簿 No.80</BadendIcon>
        </td>
        <td>
            被人借刀殺死
        </td>
        <td>
            你死在南宮淺手裡，南宮淺死在唐門手裡，<br>
            唐門毀在南宮世家手裡，冤冤相報何時了？
        </td>
        <td>
            南宮淺好感≧40，在武林大會<MarkdownWrapper>[向南宮家致哀](/event/simple/3-10-2-戰後閒聊#致哀南宮)</MarkdownWrapper>時選擇<MarkdownWrapper>[追南宮淺](/event/simple/3-10-2-追南宮淺)</MarkdownWrapper>，對決南宮淺落敗
        </td>
        <td>
            這叫...一物剋一物？
        </td>
    </tr>
    <tr>
        <td id="生死簿-No.81">
            <details class="bd-toggle"><summary aria-label="展開或收合"></summary></details>
            <BadendIcon :no="81">生死簿 No.81</BadendIcon>
        </td>
        <td>
            洩憤不成反被殺
        </td>
        <td>
            世上多的是不講理的事，這便是不自量力的下場。
        </td>
        <td>
            <MarkdownWrapper>[武林大會](/event/simple/3-10-2-武林大會)</MarkdownWrapper>大戰後<MarkdownWrapper>[向南宮家致哀](/event/simple/3-10-2-戰後閒聊#致哀南宮)</MarkdownWrapper>時，
            選擇👉<MarkdownWrapper>[「追南宮淺」](/event/simple/3-10-2-追南宮淺)</MarkdownWrapper>，追上後對決南宮淺獲勝，選擇👉「追不上也要打你一頓」，對戰袁無憲落敗
        </td>
        <td class="bd-empty">
            -
        </td>
    </tr>
    <tr>
        <td id="生死簿-No.82">
            <details class="bd-toggle"><summary aria-label="展開或收合"></summary></details>
            <BadendIcon :no="82">生死簿 No.82</BadendIcon>
        </td>
        <td>
            跟黑暗大法師一樣
        </td>
        <td>
            因為你不光明的行徑，故稱黑暗。<br>
            因為你宛如施展法術般玩弄時間與人心，故稱大法師。<br>
            你負了幾人，就被分成幾半。
        </td>
        <td>
            <li>
            先符合以下任一情況:<br>
            1. 和夏侯蘭結緣，且有結緣「龍湘、上官螢、唐默鈴」中任何人，且未和葉雲裳結緣。<br>
            2. 和龍湘結緣，且有結緣「上官螢、唐默鈴、葉雲裳」中任何兩人。<br>
            </li>
            <li>
            滅門線或西武林線第四年大戰當旬行動次數＞2時，點選任意設施觸發<br>
            <MarkdownWrapper>[修羅場](/event/simple/4-01-2-修羅場)</MarkdownWrapper>事件，並進入對決後落敗。
            </li>
        </td>
        <td>
            <b>捏他：</b>《遊戲王》的標誌性怪獸，<br>
            黑暗大法師只要集齊五張<br>
            (頭、右手、右腳、左手、左腳)<br>
            就可以宣告遊戲勝利。<br>
            事實上也叫做五馬分屍、<br>
            五等分的趙活。<br>
            (至於每等分是不是一樣大，你就別問了吧)
        </td>
    </tr>
    <tr>
        <td id="生死簿-No.83">
            <details class="bd-toggle"><summary aria-label="展開或收合"></summary></details>
            <BadendIcon :no="83">生死簿 No.83</BadendIcon>
        </td>
        <td>
            殉情
        </td>
        <td>
            你快步追上了<Girl3Icon>小梅</Girl3Icon>，<Girl3Icon>小梅</Girl3Icon>又好氣又好笑，<br>
            希望你下次別再那麼衝動了。
        </td>
        <td>
            西武林盟會戰前，未認出<Girl3Icon>小梅</Girl3Icon>假扮的大師兄，隨後的決鬥在5回合內使用單一行動戰勝
        </td>
        <td>
            剩餘血量＜99%時，決鬥會直接結束，僅能用一招決出勝負
        </td>
    </tr>
    <tr>
        <td id="生死簿-No.84">
            <details class="bd-toggle"><summary aria-label="展開或收合"></summary></details>
            <BadendIcon :no="84">生死簿 No.84</BadendIcon>
        </td>
        <td>
            被嚇死
        </td>
        <td>
            太可怕了。
        </td>
        <td>
            組成西武林盟，武林大會沒有支援錦香宮(武林大會上不能收留<Girl8Icon>龍湘</Girl8Icon>，因為收留<Girl8Icon>龍湘</Girl8Icon>後就只能支援錦香宮)，丹霞子沒加入唐門(不能派四師兄向崆峒派求援且失敗)
            並在唐門圍攻戰中，選擇「戰略：唐門出擊」，之後在萬里鵬程使用音波功時選擇「緊閉大門」， 內力<20　或　性情<20，會直接被嚇死。
        </td>
        <td>
            我也覺得
        </td>
    </tr>
    <tr>
        <td id="生死簿-No.85">
            <details class="bd-toggle"><summary aria-label="展開或收合"></summary></details>
            <BadendIcon :no="85">生死簿 No.85</BadendIcon>
        </td>
        <td>
            被蛇咬死
        </td>
        <td>
            身為唐門弟子，卻被毒蛇咬死，<br>
            非但無人同情，反而令人發噱。
        </td>
        <td>
            下山遇到<Girl8Icon>龍湘</Girl8Icon>，發現錢被偷時，幫<Girl8Icon>龍湘</Girl8Icon>搶回錢，與乞丐戰鬥時戰敗(戰鬥時乞丐會叫蛇幫忙)
        </td>
        <td class="bd-empty">
            -
        </td>
    </tr>
    <tr>
        <td id="生死簿-No.86">
            <details class="bd-toggle"><summary aria-label="展開或收合"></summary></details>
            <BadendIcon :no="86">生死簿 No.86</BadendIcon>
        </td>
        <td>
            被肉包噎死
        </td>
        <td>
            你眼看對方人多勢眾，打不過，<br>
            抓了幾個肉包塞嘴裡便跑，有道是天理昭昭<br>
            ，報應不爽，你給包子活活噎死了。<br>
            路過的狗從你嘴裡挖出包子吃掉。
        </td>
        <td>
            下山觸發<Girl8Icon>龍湘</Girl8Icon>買肉包事件，選砸店(道德壞人以下，性情勇敢以上)，後續戰鬥戰敗
        </td>
        <td>
            好孩子要細嚼慢嚥喔！
        </td>
    </tr>
    <tr>
        <td id="生死簿-No.87">
            <details class="bd-toggle"><summary aria-label="展開或收合"></summary></details>
            <BadendIcon :no="87">生死簿 No.87</BadendIcon>
        </td>
        <td>
            黑吃黑失敗
        </td>
        <td>
            真正的廢物，連搶個劫都辦不到。<br>
            對，說的就是你。
        </td>
        <td>
            許大鯨強賣魚鮮事件，扁贏和尚後逃跑，勒索許大鯨武功祕笈戰敗
        </td>
        <td>
            <MarkdownWrapper>~~抱歉，我廢QQ~~</MarkdownWrapper>
        </td>
    </tr>
    <tr>
        <td id="生死簿-No.88">
            <details class="bd-toggle"><summary aria-label="展開或收合"></summary></details>
            <BadendIcon :no="88">生死簿 No.88</BadendIcon>
        </td>
        <td>
            被賣藝人的毒蛇咬死
        </td>
        <td>
            蛇見了你，心裡害怕，<br>
            為了自保才咬你的。
        </td>
        <td>
            在唐門出去逛街觸發事件，李富貴聽蛇舞，蛇跑出來咬人，與蛇戰鬥時戰敗
        </td>
        <td>
            感覺跟<BadendIcon :no="85">生死簿 No.85</BadendIcon>差不多吧？
        </td>
    </tr>
    <tr>
        <td id="生死簿-No.89">
            <details class="bd-toggle"><summary aria-label="展開或收合"></summary></details>
            <BadendIcon :no="89">生死簿 No.89</BadendIcon>
        </td>
        <td>
            公報私仇殺
        </td>
        <td>
            就算他<Girl4Icon>南宮深不要的人</Girl4Icon>，也輪不到你染指！<br>
            去死吧！
        </td>
        <td class="bd-empty">
            -
        </td>
        <td class="bd-empty">
            -
        </td>
    </tr>
    <tr>
        <td id="生死簿-No.90">
            <details class="bd-toggle"><summary aria-label="展開或收合"></summary></details>
            <BadendIcon :no="90">生死簿 No.90</BadendIcon>
        </td>
        <td>
            偷吃被老丈人砍死
        </td>
        <td>
            你又沒啥好希罕的，老丈人對你壓根不需要容忍，<br>
            剁碎了餵狗，再給<Girl4Icon>女兒</Girl4Icon>找個更好更俊的。
        </td>
        <td class="bd-empty">
            -
        </td>
        <td class="bd-empty">
            -
        </td>
    </tr>
    <tr>
        <td id="生死簿-No.91">
            <details class="bd-toggle"><summary aria-label="展開或收合"></summary></details>
            <BadendIcon :no="91">生死簿 No.91</BadendIcon>
        </td>
        <td>
            六親不認的胖子
        </td>
        <td>
            每個人都有逆鱗，四師兄的逆鱗長得像銅錢。
        </td>
        <td>
            參照以下流程:<br>
            <li>唐惟元好感≥40，且銀兩≥100，至男弟子房找<MarkdownWrapper>[四師兄閒聊](/event/simple/0-0-0-四師兄閒聊)</MarkdownWrapper>，選擇「挑戰四師兄」，觸發對決並獲勝</li>
            <li>唐惟元好感≥50，再至男弟子房找四師兄閒聊，選擇「四師兄的實力」</li>
            <li>銀兩≥1000，再與四師兄閒聊選擇「挑戰全力四師兄」，觸發對決後落敗</li>
        </td>
        <td class="bd-empty">
            -
        </td>
    </tr>
    <tr>
        <td id="生死簿-No.92">
            <details class="bd-toggle"><summary aria-label="展開或收合"></summary></details>
            <BadendIcon :no="92">生死簿 No.92</BadendIcon>
        </td>
        <td>
            假死變真死
        </td>
        <td>
            裝死的風險請參閱江湖鬼蜮錄。
        </td>
        <td>
            <MarkdownWrapper>[破廟密謀](/event/simple/2-08-2-破廟密謀)</MarkdownWrapper>事件中，躺在地上裝死被刺死。<br>
        </td>
        <td>
            <MarkdownWrapper>~~基金投資有賺有賠，申購前應詳閱公開說明書。~~</MarkdownWrapper>
        </td>
    </tr>
    <tr>
        <td id="生死簿-No.93">
            <details class="bd-toggle"><summary aria-label="展開或收合"></summary></details>
            <BadendIcon :no="93">生死簿 No.93</BadendIcon>
        </td>
        <td>
            功成名將的腳下枯骨
        </td>
        <td>
            殺了你，江湖少俠的經驗值增加了。<br>
            將來他還會殺掉很多像你這樣的嘍囉，<br>
            並且獲得金錢與道具。
        </td>
        <td>
            <MarkdownWrapper>[破廟密謀](/event/simple/2-08-2-破廟密謀)</MarkdownWrapper>事件中，選擇跑路且戰敗。<br>
        </td>
        <td class="bd-empty">
            -
        </td>
    </tr>
    <tr>
        <td id="生死簿-No.94">
            <details class="bd-toggle"><summary aria-label="展開或收合"></summary></details>
            <BadendIcon :no="94">生死簿 No.94</BadendIcon>
        </td>
        <td>
            被驚恐的師姊妹失手打死
        </td>
        <td>
            大半夜你不吱聲就先露臉，是想嚇死誰？<br>
            你活該啦！
        </td>
        <td>
            破廟線中直接闖入女弟子房後戰敗
        </td>
        <td class="bd-empty">
            -
        </td>
    </tr>
    <tr>
        <td id="生死簿-No.95">
            <details class="bd-toggle"><summary aria-label="展開或收合"></summary></details>
            <BadendIcon :no="95">生死簿 No.95</BadendIcon>
        </td>
        <td>
            快劍封喉
        </td>
        <td>
            葉家兄妹卸下了肩上重擔，但盼能夠投胎到好人家。<br>
            而你個畜生自然要去到畜生道。
        </td>
        <td>
            青城線<MarkdownWrapper>[「青城醒轉」](/event/simple/2-08-3-青城醒轉)</MarkdownWrapper>事件，道德為惡棍，申屠龍把脈的時候決鬥並打贏。
        </td>
        <td class="bd-empty">
            -
        </td>
    </tr>
    <tr>
        <td id="生死簿-No.96">
            <details class="bd-toggle"><summary aria-label="展開或收合"></summary></details>
            <BadendIcon :no="96">生死簿 No.96</BadendIcon>
        </td>
        <td>
            降魔不成反被降
        </td>
        <td>
            史書由勝者書寫，贏家說的才算話。<br>
            你會輸，只因為正義必勝！受死吧邪魔歪道！
        </td>
        <td>
            青城留學線，<MarkdownWrapper>[「青城段考」](/event/simple/2-11-3-青城段考)</MarkdownWrapper>下山的時候遇到地獄道鬼卒，選擇👉「青城對我有恩，必須幫忙」進入決鬥打輸。
        </td>
        <td class="bd-empty">
            -
        </td>
    </tr>
    <tr>
        <td id="生死簿-No.97">
            <details class="bd-toggle"><summary aria-label="展開或收合"></summary></details>
            <BadendIcon :no="97">生死簿 No.97</BadendIcon>
        </td>
        <td>
            全家餐
        </td>
        <td>
            狼把你拖走吃了，全家中毒而亡。
        </td>
        <td>
            青城留學結尾，<MarkdownWrapper>[逃離青城](/event/simple/2-11-3-逃離青城)</MarkdownWrapper>途中守夜時遇到野狼戰敗
        </td>
        <td class="bd-empty">
            -
        </td>
    </tr>
    <tr>
        <td id="生死簿-No.98">
            <details class="bd-toggle"><summary aria-label="展開或收合"></summary></details>
            <BadendIcon :no="98">生死簿 No.98</BadendIcon>
        </td>
        <td>
            敗寇之死
        </td>
        <td>
            贏的才是大俠，死掉的只是屍體。
        </td>
        <td>
            青城留學線結尾，<MarkdownWrapper>[逃離青城](/event/simple/2-11-3-逃離青城)</MarkdownWrapper>途中被同門勸降，開戰後戰敗
        </td>
        <td class="bd-empty">
            -
        </td>
    </tr>
    <tr>
        <td id="生死簿-No.99">
            <details class="bd-toggle"><summary aria-label="展開或收合"></summary></details>
            <BadendIcon :no="99">生死簿 No.99</BadendIcon>
        </td>
        <td>
            走路不看路而死
        </td>
        <td>
            千萬不要倒退走路，除非你腚子開了眼。
        </td>
        <td>
            <MarkdownWrapper>[「拷問南宮己」](/event/simple/2-09-1-拷問南宮己)</MarkdownWrapper>事件中，替南宮己求情後骰到【🎲＜20 很可疑】。<br>
            • 需求: 修養＞40，且性情＜80，且道德≥40，且唐錚好感＜20(無命運收束)或＜70(有命運收束)。<br>
        </td>
        <td class="bd-empty">
            -
        </td>
    </tr>
    <tr>
        <td id="生死簿-No.100">
            <details class="bd-toggle"><summary aria-label="展開或收合"></summary></details>
            <BadendIcon :no="100">生死簿 No.100</BadendIcon>
        </td>
        <td>
            手賤而死
        </td>
        <td>
            有沒有人告訴過你別胡亂開別的抽屜？
        </td>
        <td>
            <MarkdownWrapper>[「拷問南宮己」](/event/simple/2-09-1-拷問南宮己)</MarkdownWrapper>事件中，開藥櫃時手賤開其他的。
        </td>
        <td class="bd-empty">
            -
        </td>
    </tr>
    <tr>
        <td id="生死簿-No.101">
            <details class="bd-toggle"><summary aria-label="展開或收合"></summary></details>
            <BadendIcon :no="101">生死簿 No.101</BadendIcon>
        </td>
        <td>
            被反震而死
        </td>
        <td>
            他都沒有出手，你就已經倒下了。
        </td>
        <td>
            <MarkdownWrapper>[「拷問南宮己」](/event/simple/2-09-1-拷問南宮己)</MarkdownWrapper>事件中，審問選擇「肉體摧殘」並戰敗。<br>
        </td>
        <td>
            <b>捏他：</b>我都沒用力，你卻倒下了《西遊記後傳》
        </td>
    </tr>
    <tr>
        <td id="生死簿-No.102">
            <details class="bd-toggle"><summary aria-label="展開或收合"></summary></details>
            <BadendIcon :no="102">生死簿 No.102</BadendIcon>
        </td>
        <td>
            狼的宵夜
        </td>
        <td>
            狼對你的滋味給予好評。
        </td>
        <td>
            曾進入破廟線，十二月上旬<MarkdownWrapper>[「葉雲舟歸來」](/event/simple/2-12-1-葉雲舟歸來)</MarkdownWrapper>事件中，與葉雲舟為「點心殘渣」打一場並戰敗，醒來會在煉丹房，二師兄好感＜30會把你丟出去餵狼，戰敗即可
        </td>
        <td class="bd-empty">
            -
        </td>
    </tr>
    <tr>
        <td id="生死簿-No.103">
            <details class="bd-toggle"><summary aria-label="展開或收合"></summary></details>
            <BadendIcon :no="103">生死簿 No.103</BadendIcon>
        </td>
        <td>
            護花死者
        </td>
        <td>
            你生前沒屁用，<br>
            好歹屍身腐朽之後，化作春泥尚能護花。
        </td>
        <td>
            <MarkdownWrapper>[「雲裳結緣」](/event/simple/3-05-1-雲裳結緣)</MarkdownWrapper>的子事件<MarkdownWrapper>[「山道之戰」](/event/simple/3-05-1-山道之戰)</MarkdownWrapper>中，先戰勝段智秀。
            接著戰鐡冠道人時，未滿4回合落敗。<br>
        </td>
        <td>
            <b>捏他：</b>護花使者
        </td>
    </tr>
    <tr>
        <td id="生死簿-No.104">
            <details class="bd-toggle"><summary aria-label="展開或收合"></summary></details>
            <BadendIcon :no="104">生死簿 No.104</BadendIcon>
        </td>
        <td>
            吸毒死
        </td>
        <td>
            你都知道有劇毒，還吸，你到底有什麼毛病？
        </td>
        <td>
            <MarkdownWrapper>[「雲裳結緣」](/event/simple/3-05-1-雲裳結緣)</MarkdownWrapper>的子事件<MarkdownWrapper>[「谷底生活」](/event/simple/3-05-1-谷底生活)</MarkdownWrapper>時，第三天採得藥草【🎲≥66 劇毒的藥草】，且道德＜40，選擇👉「對，必須用嘴吸出來(騙人)」。<br>
        </td>
        <td class="bd-empty">
            -
        </td>
    </tr>
    <tr>
        <td id="生死簿-No.105">
            <details class="bd-toggle"><summary aria-label="展開或收合"></summary></details>
            <BadendIcon :no="105">生死簿 No.105</BadendIcon>
        </td>
        <td>
            傳說之下
        </td>
        <td>
            千面人魔的傳說，更添一筆。
        </td>
        <td>
            <MarkdownWrapper>[和葉雲裳結緣](/event/pursuit/girl2)</MarkdownWrapper>並進入西武林線，於<MarkdownWrapper>[東西武林盟會戰](/event/detailed_description/4-02-2-東西武林盟會戰)</MarkdownWrapper>時選擇「護衛三師兄」，前兩場獲勝後，對戰無相祖師的第一場未達8回合落敗，或第二場落敗。
        </td>
        <td>
            <b>捏他：</b>同名游戲 undertale
        </td>
    </tr>
    <tr>
        <td id="生死簿-No.106">
            <details class="bd-toggle"><summary aria-label="展開或收合"></summary></details>
            <BadendIcon :no="106">生死簿 No.106</BadendIcon>
        </td>
        <td>
            含笑而終
        </td>
        <td>
            人家好心來劫獄，你竟恩將仇報？<br>
            於是求仁得仁，當場殞命。<br>
        </td>
        <td>
            <li>
            🚩<MarkdownWrapper>[留學崆峒](/event/simple/2-02-1-留學討論)</MarkdownWrapper>並
            🚩<MarkdownWrapper>[入飛天門](/event/simple/2-03-1-崆峒留學)</MarkdownWrapper>。
            </li>
            <li>
            <MarkdownWrapper>[飛天門霸凌](/event/simple/2-03-3-飛天門霸凌)</MarkdownWrapper>時，
            🚩飛天門霸凌逃跑結果 = <MarkdownWrapper>[被夏侯蘭抓](/event/simple/2-03-3-飛天門霸凌#崆峒圍殺)</MarkdownWrapper>
            或 <MarkdownWrapper>[捲入混戰](/event/simple/2-03-3-飛天門霸凌#逃入無色市集)</MarkdownWrapper>。
            </li>
            <li>
            隨後觸發<MarkdownWrapper>[鎮魂獄羈押](/event/simple/2-03-3-鎮魂獄羈押)</MarkdownWrapper>，
            進行至<MarkdownWrapper>[小梅更衣](/event/simple/2-03-3-鎮魂獄羈押#小梅更衣)</MarkdownWrapper>時，
            道德＜40，且性情≥60，<br>
            選擇👉「聽話讓我看看」，再擲骰到【🎲≥50 看到了一點】。
            </li>
        </td>
        <td class="bd-empty">
            -
        </td>
    </tr>
    <tr>
        <td id="生死簿-No.107">
            <details class="bd-toggle"><summary aria-label="展開或收合"></summary></details>
            <BadendIcon :no="107">生死簿 No.107</BadendIcon>
        </td>
        <td>
            被鳥殺死
        </td>
        <td>
            你是千古第一例，也是唯一一例受害者。
        </td>
        <td>
            <li>
            🚩<MarkdownWrapper>[留學崆峒](/event/simple/2-02-1-留學討論)</MarkdownWrapper>並
            🚩<MarkdownWrapper>[入飛天門](/event/simple/2-03-1-崆峒留學)</MarkdownWrapper>。
            </li>
            <li>
            🚩<MarkdownWrapper>[開啟鶴崖](/event/simple/2-03-3-鶴崖事件集#解鎖條件)</MarkdownWrapper>後，
            點選鶴崖指令，且未觸發特殊事件。
            </li>
            <li>
            觸發<MarkdownWrapper>[「向火閃電討教」](/event/simple/2-03-3-向火閃電討教)</MarkdownWrapper>後，對決落敗。
            </li>
        </td>
        <td class="bd-empty">
            -
        </td>
    </tr>
    <tr>
        <td id="生死簿-No.108">
            <details class="bd-toggle"><summary aria-label="展開或收合"></summary></details>
            <BadendIcon :no="108">生死簿 No.108</BadendIcon>
        </td>
        <td>
            跟情敵同歸於盡
        </td>
        <td>
            你們倆誰也別想好過，下黃泉接著再打，<br>
            然後她去嫁別人。<br>
        </td>
        <td>
            <li>
            🚩<MarkdownWrapper>[留學崆峒](/event/simple/2-02-1-留學討論)</MarkdownWrapper>
            </li>
            <li>
            由<Girl3Icon>虞小梅</Girl3Icon>途徑觸發<MarkdownWrapper>[郁竹返家準備](/event/simple/2-04-1-郁竹返家準備#發現郁竹)</MarkdownWrapper>，<br>
            事件中選擇👉「追上去看看」，戰余公子落敗。
            </li>
        </td>
        <td class="bd-empty">
            -
        </td>
    </tr>
    <tr>
        <td id="生死簿-No.109">
            <details class="bd-toggle"><summary aria-label="展開或收合"></summary></details>
            <BadendIcon :no="109">生死簿 No.109</BadendIcon>
        </td>
        <td>
            冤獄而死
        </td>
        <td>
            你被當軍火頭子的黨羽，<br>
            有通敵叛國之嫌，活活關到死。<br>
            順帶一題，小竹順利洗清嫌疑獲釋了。<br>
        </td>
        <td>
            <li>
            🚩<MarkdownWrapper>[留學崆峒](/event/simple/2-02-1-留學討論)</MarkdownWrapper>，
            <MarkdownWrapper>[郁竹返家](/event/simple/2-04-2-郁竹返家)</MarkdownWrapper>的
            <MarkdownWrapper>[返家路程](/event/simple/2-04-2-返家路程)</MarkdownWrapper>或
            <MarkdownWrapper>[返回崆峒](/event/simple/2-04-2-返回崆峒)</MarkdownWrapper>時，
            隨機觸發<MarkdownWrapper>[「戰官兵」](/event/simple/2-04-2-返家路程#遇捕快)</MarkdownWrapper>並落敗。
            </li>
        </td>
        <td class="bd-empty">
            -
        </td>
    </tr>
    <tr>
        <td id="生死簿-No.110">
            <details class="bd-toggle"><summary aria-label="展開或收合"></summary></details>
            <BadendIcon :no="110">生死簿 No.110</BadendIcon>
        </td>
        <td>
            灰飛湮滅
        </td>
        <td>
            遙想公子當年，小竹初嫁了，雄姿英發。<br>
            鐵鎚圍巾，談笑間，趙活灰飛湮滅。
        </td>
        <td>
            <li>🚩<MarkdownWrapper>[留學崆峒](/event/simple/2-02-1-留學討論)</MarkdownWrapper>。</li>
            <li>由<Girl3Icon>虞小梅</Girl3Icon>途徑觸發<MarkdownWrapper>[郁竹返家準備](/event/simple/2-04-1-郁竹返家準備)</MarkdownWrapper>。</li>
            <li>
            <MarkdownWrapper>[郁竹返家](/event/simple/2-04-2-郁竹返家)</MarkdownWrapper>的
            <MarkdownWrapper>[家人反目](/event/simple/2-04-2-家人反目)</MarkdownWrapper>時，<br>
            心上人非<Girl6Icon>郁竹</Girl6Icon>，並選擇👉「揍小竹全家」。<br>
            接著觸發🆚「戰余公子」後獲勝，再觸發🆚「戰郁竹」後落敗。
            </li>
        </td>
        <td>
            <b>捏他：</b>蘇軾〈念奴嬌．赤壁懷古〉：<br>
            遙想公瑾當年，小喬初嫁了，雄姿英發。<br>
            羽扇綸巾，談笑處、強虜灰飛煙滅。
        </td>
    </tr>
    <tr>
        <td id="生死簿-No.111">
            <details class="bd-toggle"><summary aria-label="展開或收合"></summary></details>
            <BadendIcon :no="111">生死簿 No.111</BadendIcon>
        </td>
        <td>
            試劍的犧牲品
        </td>
        <td>
            有些神經病相信一柄好劍必須殺人沾血才算開鋒，<br>
            於是你個路人倒楣鬼就此犧牲了性命。
        </td>
        <td>
            <li>🚩<MarkdownWrapper>[留學崆峒](/event/simple/2-02-1-留學討論)</MarkdownWrapper></li>
            <li>🚩造訪鐵拳巷次數≥4</li>
            <li><Girl6Icon>郁竹</Girl6Icon>好感≥25</li>
            <li>🚩<MarkdownWrapper>[神兵帖進度](/event/simple/2-05-3-神兵帖系列事件)</MarkdownWrapper>=0</li>
            <li>第二年五月下旬至六月中旬間，點選「鐵拳巷」指令觸發<MarkdownWrapper>[「神兵會請帖」](/event/simple/2-05-3-神兵會請帖)</MarkdownWrapper>事件</li>
            <li>事件中，觸發🆚「戰鐵匠」後對決落敗</li>
        </td>
        <td class="bd-empty">
            -
        </td>
    </tr>
    <tr>
        <td id="生死簿-No.112">
            <details class="bd-toggle"><summary aria-label="展開或收合"></summary></details>
            <BadendIcon :no="112">生死簿 No.112</BadendIcon>
        </td>
        <td>
            小梅的謀殺
        </td>
        <td>
            今天的小梅是壞小梅，<br>
            壞人做壞事根本不皺一下眉頭。
        </td>
        <td>
            <li>🚩<MarkdownWrapper>[留學崆峒](/event/simple/2-02-1-留學討論)</MarkdownWrapper></li>
            <li>🚩<MarkdownWrapper>[神兵帖進度=1](/event/simple/2-05-3-神兵會請帖)</MarkdownWrapper></li>
            <li>達成🚩被郁竹無視次數(見備註)≥2</li>
            <li>一旬內未主動前往鐵拳巷觸發<MarkdownWrapper>[「郁竹的煩惱」](/event/simple/2-05-3-郁竹的煩惱)</MarkdownWrapper></li>
            <li>
            下一旬行動次數≤2時，自動觸發<MarkdownWrapper>[「崆峒神雷劍」](/event/simple/2-06-1-崆峒神雷劍)</MarkdownWrapper>，<br>
            事件中擲骰到【🎲＜30 哇】
            </li>
        </td>
        <td>
            <li>
            🚩被郁竹無視次數:<br>
            在觸發🚩<MarkdownWrapper>[「郁竹想打造神兵」](/event/simple/2-05-3-神兵會請帖#神兵會請帖)</MarkdownWrapper>後，<br>
            <MarkdownWrapper>[「鐵拳巷打鐵」](/system/training/)</MarkdownWrapper>指令新增的<br>
            「郁竹鍛劍」事件中可增加。
            </li>
        </td>
    </tr>
    <tr>
        <td id="生死簿-No.113">
            <details class="bd-toggle"><summary aria-label="展開或收合"></summary></details>
            <BadendIcon :no="113">生死簿 No.113</BadendIcon>
        </td>
        <td>
            為國捐軀
        </td>
        <td>
            然而大宋官家不會感激你，<br>
            沒有人會記得你。
        </td>
        <td>
            <li>
            觸發<MarkdownWrapper>[襄陽行](/event/simple/2-10-1-襄陽行#觸發條件)</MarkdownWrapper>。
            事件進行至<MarkdownWrapper>[宋金糾紛](/event/simple/2-10-1-宋金糾紛)</MarkdownWrapper>時，
            選擇「主動請纓」，觸發🆚戰胡嵩，且對決落敗。
            </li>
        </td>
        <td class="bd-empty">
            -
        </td>
    </tr>
    <tr>
        <td id="生死簿-No.114">
            <details class="bd-toggle"><summary aria-label="展開或收合"></summary></details>
            <BadendIcon :no="114">生死簿 No.114</BadendIcon>
        </td>
        <td>
            新絕招的祭品
        </td>
        <td>
            每個新絕招現世，都要宰幾個無關緊要的嘍囉，<br>
            顯示這招很厲害。
        </td>
        <td>
            <li>🚩<MarkdownWrapper>[拜師夏侯蘭](/event/simple/2-04-1-衣服遭竊)</MarkdownWrapper></li>
            <li><MarkdownWrapper>[武林盟對策](/event/simple/3-12-1-武林盟對策.html)</MarkdownWrapper>中決定成立西武林盟或頑抗到底後，夏侯蘭講解事件骰出【🎲≥60 實戰解說】及【🎲＜50 中招】</li>
        </td>
        <td class="bd-empty">
            -
        </td>
    </tr>
    <tr>
        <td id="生死簿-No.115">
            <details class="bd-toggle"><summary aria-label="展開或收合"></summary></details>
            <BadendIcon :no="115">生死簿 No.115</BadendIcon>
        </td>
        <td>
            暴斃
        </td>
        <td>
            你的對手肋骨斷了，只道此戰必敗，<br>
            殊不知你比他還要無能，當場暴斃猝死。
        </td>
        <td>
            <li>🚩<MarkdownWrapper>[拜師夏侯蘭](/event/simple/2-04-1-衣服遭竊)</MarkdownWrapper></li>
            <li>修養＜40</li>
            <li>第三年十二月上旬<MarkdownWrapper>[武林盟對策](/event/simple/3-12-1-武林盟對策.html)</MarkdownWrapper>後，夏侯蘭講解武功事件中骰出【🎲≥60 實戰解說】及【🎲≥50 迴避】，決鬥落敗。</li>
        </td>
        <td class="bd-empty">
            -
        </td>
    </tr>
    <tr>
        <td id="生死簿-No.116">
            <details class="bd-toggle"><summary aria-label="展開或收合"></summary></details>
            <BadendIcon :no="116">生死簿 No.116</BadendIcon>
        </td>
        <td>
            人有失足
        </td>
        <td>
            戰勝金烏上人的你，居然命喪路邊山匪之手。<br>
            那幾個山賊藉此成為了江湖傳說，<br>
            都各自娶了好幾個老婆，光宗耀祖。
        </td>
        <td>
            第三年五月上旬，崆峒爭奪戰<MarkdownWrapper>[前往崆峒路上](/event/simple/3-05-1-去程路途)</MarkdownWrapper>，大地圖隨機事件遭遇山賊，決鬥時落敗
        </td>
        <td class="bd-empty">
            -
        </td>
    </tr>
    <tr>
        <td id="生死簿-No.117">
            <details class="bd-toggle"><summary aria-label="展開或收合"></summary></details>
            <BadendIcon :no="117">生死簿 No.117</BadendIcon>
        </td>
        <td>
            玄功門之變
        </td>
        <td>
            你命喪於史稱「玄功門之變」的崆峒武裝政變事件，<br>
            成為無數個不記名的犧牲者之一，<br>
            你的心上人自始至終不知你曾為她來過。
        </td>
        <td>
            第三年五月上旬，崆峒爭奪戰前往崆峒<MarkdownWrapper>[行經崆峒地界](/event/simple/3-05-1-抵達崆峒)</MarkdownWrapper>，被千燈樓刺客包圍時骰出【🎲＜60 保護郁城】，決鬥落敗
        </td>
        <td class="bd-empty">
            -
        </td>
    </tr>
    <tr>
        <td id="生死簿-No.118">
            <details class="bd-toggle"><summary aria-label="展開或收合"></summary></details>
            <BadendIcon :no="118">生死簿 No.118</BadendIcon>
        </td>
        <td>
            鞭死
        </td>
        <td>
            荊紅打敗你，點了燈，<br>
            才發現與她廝殺的不是夏侯蘭，<br>
            而是你這麼個醜玩意兒，<br>
            盛怒之下，將你鞭屍直至變成一攤糊爛血肉。
        </td>
        <td>
            第三年五月上旬，崆峒爭奪戰中<MarkdownWrapper>[劫鎮魂獄](/event/simple/3-05-1-劫鎮魂獄)</MarkdownWrapper>時，決鬥中敗給荊紅
        </td>
        <td class="bd-empty">
            -
        </td>
    </tr>
    <tr>
        <td id="生死簿-No.119">
            <details class="bd-toggle"><summary aria-label="展開或收合"></summary></details>
            <BadendIcon :no="119">生死簿 No.119</BadendIcon>
        </td>
        <td>
            稻草
        </td>
        <td>
            你魂斷崆峒山，頭顱送回唐門示威，<br>
            新仇舊恨加一塊兒，師兄弟們失卻理智，<br>
            殺上崆峒鬥了個兩敗俱傷，回眉山路上，<br>
            遭遇千燈樓夾擊，全軍覆沒於道中。
        </td>
        <td>
            <li>途徑一: <MarkdownWrapper>[崆峒爭奪戰](/event/simple/3-05-1-崆峒爭奪戰)</MarkdownWrapper><Girl6Icon>郁竹</Girl6Icon>路線中，
            金烏上人自封掌派人後<MarkdownWrapper>[對決眾崆峒弟子](/event/simple/3-05-1-崆峒神威-竹線#眾人圍殺)</MarkdownWrapper>時落敗</li>
            <li>途徑二: <MarkdownWrapper>[崆峒爭奪戰](/event/simple/3-05-1-崆峒爭奪戰)</MarkdownWrapper><Girl6Icon>郁竹</Girl6Icon>路線中，
            在崆峒半雨屏<MarkdownWrapper>[對決金烏上人](/event/simple/3-05-1-崆峒神威-竹線#戰金烏上人)</MarkdownWrapper>時，戰至第15回合或落敗</li>
        </td>
        <td class="bd-empty">
            -
        </td>
    </tr>
    <tr>
        <td id="生死簿-No.120">
            <details class="bd-toggle"><summary aria-label="展開或收合"></summary></details>
            <BadendIcon :no="120">生死簿 No.120</BadendIcon>
        </td>
        <td>
            探險隊全滅
        </td>
        <td>
            冒險不只是怦然心跳熱血沸騰，還伴隨著風險。
        </td>
        <td>
            <li>🚩崆峒探險隊次數≥4</li>
            <li>崆峒探險隊隨機事件觸發前往奪魄森林探險，骰出【🎲≥90 小梅】以外的選項</li>
        </td>
        <td class="bd-empty">
            -
        </td>
    </tr>
    <tr>
        <td id="生死簿-No.121">
            <details class="bd-toggle"><summary aria-label="展開或收合"></summary></details>
            <BadendIcon :no="121">生死簿 No.121</BadendIcon>
        </td>
        <td>
            撞牆死
        </td>
        <td>
            你卡在牆上摳不下來。
        </td>
        <td>
            留學崆峒觸發<MarkdownWrapper>[「初入鐵拳巷」](/event/simple/2-03-1-初入鐵拳巷.html)</MarkdownWrapper>時選擇「介入」，決鬥勝利後骰出【🎲＜30 死掉了】
        </td>
        <td class="bd-empty">
            -
        </td>
    </tr>
    <tr>
        <td id="生死簿-No.122">
            <details class="bd-toggle"><summary aria-label="展開或收合"></summary></details>
            <BadendIcon :no="122">生死簿 No.122</BadendIcon>
        </td>
        <td>
            餓死
        </td>
        <td>
            不是所有人跌入秘境都有機會逃出生天，<br>
            好比你就沒那個命。
        </td>
        <td>
            <li>📕十八種奇兵鍛法雜記LV≥3</li>
            <li>崆峒鐵拳巷選擇「雜匠」行動隨機觸發</li>
        </td>
        <td class="bd-empty">
            -
        </td>
    </tr>
</tbody>
</table>

</div>

資料來源：

巴哈姆特－[【攻略】v1.05生死簿汗青書整理(有雷)](https://forum.gamer.com.tw/C.php?bsn=73317&snA=3647&tnum=3&subbsn=3)、[活俠傳事件分岐資料庫](https://mortal-web-database.vercel.app/)


::: warning
這是一個正在施工的頁面，敬請期待更多內容。
:::

<script setup>
// 生死簿列表的小功能，只在這頁用。
import { onMounted, onUnmounted } from 'vue'

// 網址帶 #生死簿-No.N 時，把那一列放到固定的搜尋列下面。
// 格子裡用 <MarkdownWrapper> 寫的字（事件連結、防雷、刪除線）要等瀏覽器掛載後才長出來，版面會跟著變，
// 直接開網址（新分頁、貼網址、從 Discord 點進來、重新整理）時，網站一開始捲到的位置不準
// （12-21 正式建置實測：那一列被搜尋列蓋住、捲過頭，手機有時完全沒捲）。
// 同一頁只改網址的 #（網址列改、上一頁／下一頁）時，瀏覽器自己捲到最上面，也會被搜尋列蓋住。
function alignRow(onlyIfCovered) {
  const id = decodeURIComponent(location.hash.slice(1))
  if (!id.startsWith('生死簿-No.')) return
  const td = document.getElementById(id)
  const bar = td?.closest('.badend-list')?.querySelector('.bd-bar')
  if (!bar || td.parentElement.hidden) return // 被搜尋藏起來的列不管
  // 搜尋列黏住時的下緣：它的 top（網站上方固定那幾條的高度）＋自己的高度
  const barBottom = parseFloat(getComputedStyle(bar).top) + bar.offsetHeight
  const rowTop = td.parentElement.getBoundingClientRect().top
  if (onlyIfCovered && rowTop >= barBottom) return
  window.scrollTo({ top: window.scrollY + rowTop - barBottom - 12, behavior: 'instant' })
}

// 改 # 時：等 0.6 秒（網站自己的跳轉可能還在平滑捲動），還被蓋住才校正。
// 頁面裡點「跳到」、點連結本來就會落在搜尋列下面，不會被這裡改到
function onHashChange() {
  setTimeout(() => alignRow(true), 600)
}

onMounted(() => {
  window.addEventListener('hashchange', onHashChange)
  if (!location.hash) return
  // 直接開網址：頁面載完（load）後再校正，版面可能分幾次才穩定，所以校正三次。
  // 一定要等 load：載入中瀏覽器會自己一直捲回 # 的位置，太早校正會被蓋掉。
  // 使用者自己先動了（捲動、點擊、按鍵）就不再校正，免得搶畫面
  let userMoved = false
  const stop = () => { userMoved = true }
  const events = ['wheel', 'touchstart', 'mousedown', 'keydown']
  events.forEach((t) => window.addEventListener(t, stop, { passive: true }))
  const run = () => {
    for (const ms of [100, 500, 1200]) setTimeout(() => { if (!userMoved) alignRow(false) }, ms)
    setTimeout(() => events.forEach((t) => window.removeEventListener(t, stop)), 1500)
  }
  if (document.readyState === 'complete') run()
  else window.addEventListener('load', run, { once: true })
})

onUnmounted(() => {
  window.removeEventListener('hashchange', onHashChange)
  // 標亮的登記是整個網站共用的，換頁時要拿掉
  if (window.CSS?.highlights) CSS.highlights.delete('bd-hit')
})

// 「跳到」選單：點了一段就收起來（<details> 本身不會自己關）
function closeJumpMenu(e) {
  if (e.target.closest('a')) e.currentTarget.closest('details').open = false
}

// 搜尋框：打字時篩選。注音、拼音還在組字時不篩（框裡是還沒選的注音），
// 選完字會再來一次 compositionend
function onSearch(e) {
  if (e.isComposing) return
  filterRows(e.target.closest('.badend-list'), e.target.value)
}

// 「清除」鈕（搜尋中才出現，在「跳到」的位置）：清空搜尋框，列表全部回來
function clearSearch(e) {
  const list = e.currentTarget.closest('.badend-list')
  list.querySelector('.bd-search').value = ''
  filterRows(list, '')
}

// 篩選：不符合的列加 hidden 藏起來（不是拿掉），清空時拿掉 hidden 就好，不用重建。
// 多個關鍵字用空格隔開，全部都要符合；比對整列的文字（大小寫不分）
function filterRows(list, query) {
  // 開始搜尋時「跳到」會換成「清除」，選單開著的話先關掉
  list.querySelector('.bd-jump').open = false
  // 搜尋列正固定在上方（列表開頭已經捲過頭）：先捲回列表開頭，
  // 不然列表一下變短，頁面被縮到底，搜尋框會跑出畫面
  const listTop = list.getBoundingClientRect().top
  const barTop = list.querySelector('.bd-bar').getBoundingClientRect().top
  if (barTop > listTop) window.scrollBy({ top: listTop - barTop, behavior: 'instant' })
  const keys = query.toLowerCase().split(/\s+/).filter(Boolean)
  for (const row of list.querySelectorAll('tbody tr')) {
    row.hidden = !keys.every((k) => row.textContent.toLowerCase().includes(k))
    // 手機卡片收起時只看得到編號和名稱。搜尋的字在編號、名稱上找不到，就是符合在摺疊裡，
    // 自動打開那張卡片；之後不再符合、被藏起來或清空搜尋時，只把自動打開的關回去，使用者自己點開的不動
    const toggle = row.querySelector('details.bd-toggle')
    if (!toggle) continue
    const head = (row.children[0].textContent + ' ' + row.children[1].textContent).toLowerCase()
    const inside = !row.hidden && keys.length > 0 && !keys.every((k) => head.includes(k))
    if (inside && !toggle.open) {
      toggle.open = true
      toggle.dataset.auto = ''
    } else if (!inside && 'auto' in toggle.dataset) {
      toggle.open = false
      delete toggle.dataset.auto
    }
  }
  markKeys(list, keys)
}

// 標亮搜到的字：用瀏覽器的 CSS Custom Highlight API，只告訴瀏覽器哪幾段字要上色，不改頁面內容，
// 格子裡的連結、角色圖示、防雷都是 Vue 元件產生的，把字切開包 <mark> 會跟 Vue 打架。
// 不支援的舊瀏覽器只是沒顏色，篩選照常。顏色在下面 <style> 的 ::highlight(bd-hit)
function markKeys(list, keys) {
  if (!window.CSS?.highlights || typeof Highlight !== 'function') return
  const ranges = []
  if (keys.length) {
    for (const row of list.querySelectorAll('tbody tr:not([hidden])')) {
      // 整列的字串起來找（篩選也是比整列），再對回各段文字：
      // 跨元件的詞（角色圖示裡的名字接著外面的字）也標得到
      const walker = document.createTreeWalker(row, NodeFilter.SHOW_TEXT)
      const parts = []
      let text = ''
      for (let node; (node = walker.nextNode()); ) {
        parts.push([node, text.length])
        text += node.data
      }
      const lower = text.toLowerCase()
      // 第 pos 個字落在哪段文字的第幾個字；結尾要找「pos 在這段之後」的那段，不然會落到下一段的開頭
      const locate = (pos, isEnd) => {
        for (let i = parts.length - 1; i >= 0; i--) {
          const [node, start] = parts[i]
          if (isEnd ? pos > start : pos >= start) return [node, Math.min(pos - start, node.data.length)]
        }
      }
      for (const key of keys) {
        for (let at = lower.indexOf(key); at > -1; at = lower.indexOf(key, at + key.length)) {
          const range = new Range()
          range.setStart(...locate(at, false))
          range.setEnd(...locate(at + key.length, true))
          ranges.push(range)
        }
      }
    }
  }
  CSS.highlights.set('bd-hit', new Highlight(...ranges))
}
</script>


<style>
/* 生死簿列表：只套在 .badend-list 裡（頁面的 <style> 換頁後還留著，選擇器一定要限定在這頁） */

/* 搜尋框＋「跳到」按鈕排成一行，捲到列表裡時固定在網站上方那幾條下面。
   --bd-top 是上方固定的高度（12-21 量的）：小於 960 只有「頁面導航」列 48px；
   960～1279 是導覽列 96px（這個站的 --vp-nav-height）＋頁面導航 48px；1280 以上頁面導航移到右側，只剩導覽列 */
.vp-doc .badend-list { --bd-top: 48px; }
@media screen and (min-width: 960px) { .vp-doc .badend-list { --bd-top: 144px; } }
@media screen and (min-width: 1280px) { .vp-doc .badend-list { --bd-top: var(--vp-nav-height); } }
.vp-doc .badend-list > .bd-bar {
  position: sticky;
  top: var(--bd-top);
  z-index: 10;
  display: flex;
  gap: 8px;
  padding: 6px 0 10px;
  background-color: var(--vp-c-bg);
}
/* 搜尋框：樣子照 BTable 的搜尋框。字級 16px，iPhone 點進去才不會自動放大畫面 */
.vp-doc .badend-list .bd-search {
  flex: 1 1 auto;
  min-width: 0;
  height: 42px;
  padding: 8px;
  border: 1px solid var(--vp-input-border-color);
  border-radius: 4px;
  font-size: 16px;
  transition: border-color 0.25s;
}
.vp-doc .badend-list .bd-search:hover,
.vp-doc .badend-list .bd-search:focus { border-color: var(--vp-c-brand-1); }
@media screen and (min-width: 768px) {
  .vp-doc .badend-list .bd-search { flex: 0 1 300px; }
}
/* 被搜尋篩掉的列：卡片、表格列都有自己的 display，要蓋過去 */
.vp-doc .badend-list tbody tr[hidden] { display: none !important; }
/* 搜到的字標亮（程式在 markKeys）：亮黃底，跟瀏覽器的頁內尋找一樣；深色主題也用黃底、字改深色。
   防雷的灰色遮罩疊在字上面，沒翻開前看不到標亮，不會漏雷 */
.vp-doc .badend-list ::highlight(bd-hit) { background-color: #fde047; color: #1f1f1f; }
.dark .vp-doc .badend-list ::highlight(bd-hit) { background-color: #facc15; color: #1b1b1f; }
/* 格子裡直接寫的 <li> 沒有 <ul> 包著，項目符號會壓到表格的格線、跑到卡片外面 */
.vp-doc .badend-list td > li { margin-left: 1.1em; }
/* 搜尋框有字時（placeholder 不顯示）「跳到」換成「清除」：搜尋中要跳的列多半被藏起來了，跳了也沒用 */
.vp-doc .badend-list .bd-bar > .bd-clear { display: none; }
.vp-doc .badend-list .bd-bar:has(.bd-search:not(:placeholder-shown)) > .bd-jump { display: none; }
.vp-doc .badend-list .bd-bar:has(.bd-search:not(:placeholder-shown)) > .bd-clear { display: flex; }
.vp-doc .badend-list .bd-jump { position: relative; margin: 0; }
.vp-doc .badend-list .bd-jump > summary,
.vp-doc .badend-list .bd-clear {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 4px;
  min-width: 68px; /* 兩顆一樣寬，換來換去時位置不跳 */
  height: 42px;
  margin: 0; /* VitePress 有 .vp-doc summary { margin: 16px 0 } */
  padding: 0 12px;
  border: 1px solid var(--vp-input-border-color);
  border-radius: 4px;
  background-color: var(--vp-c-bg-soft);
  color: var(--vp-c-text-1);
  font: inherit;
  font-size: 14px;
  white-space: nowrap;
  list-style: none;
  cursor: pointer;
}
.vp-doc .badend-list .bd-jump > summary::-webkit-details-marker { display: none; }
.vp-doc .badend-list .bd-jump > summary::after { content: "▾"; font-size: 12px; color: var(--vp-c-text-2); }
.vp-doc .badend-list .bd-jump[open] > summary,
.vp-doc .badend-list .bd-jump > summary:hover,
.vp-doc .badend-list .bd-clear:hover { border-color: var(--vp-c-brand-1); }
.vp-doc .badend-list .bd-jump-menu {
  position: absolute;
  right: 0;
  top: 48px;
  display: grid;
  grid-template-columns: repeat(3, auto);
  gap: 2px;
  padding: 6px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 8px;
  background-color: var(--vp-c-bg-elv);
  box-shadow: var(--vp-shadow-3);
}
@media screen and (min-width: 768px) {
  .vp-doc .badend-list .bd-jump-menu {
    right: auto;
    left: 0;
    grid-template-columns: repeat(5, auto);
  }
}
.vp-doc .badend-list .bd-jump-menu a {
  display: block;
  padding: 6px 12px;
  border-radius: 6px;
  font-size: 14px;
  text-align: center;
  text-decoration: none;
  white-space: nowrap;
}
.vp-doc .badend-list .bd-jump-menu a:hover { background-color: var(--vp-c-default-soft); }

/* 跳到某一列時不要被固定的那行蓋住：VitePress 跳錨點固定把目標放在離頂端約 126px
   （scrollOffset 預設 134，不看 scroll-margin）。在每列第一格上面墊一塊透明的框、再用負邊界拉回來，
   排版不變，但網站以為這列從比較上面開始，跳過去就會落在固定那行下面。
   小於 960 固定那行的下緣是 106px，本來就擋不到，不用墊。
   透明框會疊到上一列上，所以第一格不接收點擊、裡面的東西才接收 */
.vp-doc .badend-list tbody tr > td:first-child { pointer-events: none; }
.vp-doc .badend-list tbody tr > td:first-child > * { pointer-events: auto; }
@media screen and (min-width: 960px) {
  .vp-doc .badend-list tbody tr > td:first-child { border-top: 90px solid transparent; margin-top: -90px; }
}
@media screen and (min-width: 1280px) {
  .vp-doc .badend-list tbody tr > td:first-child { border-top: 40px solid transparent; margin-top: -40px; }
}

/* 桌機：內容區最寬 1200px；編號、名稱、描述疊在第一欄 */
@media screen and (min-width: 768px) {
  .borderless #app .Layout .VPContent .VPDoc .container .content .content-container:has(.badend-list) {
    width: 100%;
    max-width: 1200px;
  }
  .vp-doc .badend-list :is(table, thead, tbody) {
    display: block;
    width: 100%;
  }
  .vp-doc .badend-list tr {
    display: grid;
    grid-template-columns: 32% 44% 1fr;
    grid-template-rows: auto auto 1fr;
    border: 1px solid var(--vp-c-divider);
    border-top: 0;
  }
  .vp-doc .badend-list thead tr {
    grid-template-rows: auto;
    border-top: 1px solid var(--vp-c-divider);
  }
  .vp-doc .badend-list :is(td, th) {
    border: 0;
    min-width: 0;
    overflow-wrap: anywhere;
  }
  .vp-doc .badend-list tr > :nth-child(1) { grid-column: 1; grid-row: 1; padding-bottom: 0; }
  .vp-doc .badend-list tr > :nth-child(2) { grid-column: 1; grid-row: 2; padding-top: 2px; padding-bottom: 0; font-weight: 600; }
  .vp-doc .badend-list tr > :nth-child(3) { grid-column: 1; grid-row: 3; padding-top: 4px; font-size: 14px; color: var(--vp-c-text-2); }
  .vp-doc .badend-list tr > :nth-child(4) { grid-column: 2; grid-row: 1 / -1; border-left: 1px solid var(--vp-c-divider); }
  .vp-doc .badend-list tr > :nth-child(5) { grid-column: 3; grid-row: 1 / -1; border-left: 1px solid var(--vp-c-divider); }
  .vp-doc .badend-list thead th:is(:nth-child(2), :nth-child(3)) { display: none; }
  .vp-doc .badend-list .bd-toggle { display: none; }
}

/* 手機：每列一張卡片，預設收起（只留編號、名稱），點卡片展開描述、條件和備註 */
@media screen and (max-width: 767px) {
  .vp-doc .badend-list :is(table, thead, tbody, tr, td, th) {
    display: block;
    width: auto;
  }
  .vp-doc .badend-list table { overflow: visible; }
  .vp-doc .badend-list thead { display: none; }
  /* 卡片用 flex 排：編號格、名稱格並排在第一行（名稱太長在自己那欄換行），其餘各佔一整行 */
  .vp-doc .badend-list tbody tr {
    position: relative;
    display: flex;
    flex-wrap: wrap;
    align-items: baseline;
    column-gap: 6px;
    margin: 0 0 8px;
    padding: 9px 36px 10px 14px;
    border: 1px solid var(--vp-c-divider);
    border-radius: 10px;
    background-color: var(--vp-c-bg-soft);
  }
  .vp-doc .badend-list :is(td, th) { border: 0; padding: 0; }
  /* 第一行：編號圖示＋名稱（名稱太長在自己那欄換行）；展開後虛線下面依序是描述、達成條件、備註 */
  .vp-doc .badend-list tr > :nth-child(1) { flex: none; font-size: 13px; }
  .vp-doc .badend-list tr > :nth-child(2) { flex: 1 1 0; min-width: 0; font-size: 16px; font-weight: 600; }
  .vp-doc .badend-list tr > :nth-child(n+3) { flex: 0 0 100%; }
  .vp-doc .badend-list tr > :nth-child(3) {
    margin-top: 10px;
    padding-top: 8px;
    border-top: 1px dashed var(--vp-c-divider);
    font-size: 14px;
    color: var(--vp-c-text-2);
  }
  .vp-doc .badend-list tr > :is(:nth-child(4), :nth-child(5)) { margin-top: 8px; }
  .vp-doc .badend-list tr > :is(:nth-child(4), :nth-child(5))::before {
    display: block;
    margin-bottom: 2px;
    font-size: 12px;
    font-weight: 600;
    color: var(--vp-c-text-3);
  }
  /* 小標用 Unicode 跳脫寫：正式建置時所有頁面的 <style> 會併成一個 CSS 檔，
     簡中頁是整份 md 轉簡體產生的，直接寫中文的話繁中、簡中兩條規則一樣，後面的蓋掉前面，
     繁中頁會出現「达成条件」（12-21 使用者在正式版看到）。跳脫碼不會被轉簡體，再用 :lang(zh-Hans) 分開 */
  .vp-doc .badend-list tr > :nth-child(4)::before { content: "\9054\6210\689D\4EF6"; } /* 達成條件 */
  .vp-doc .badend-list tr > :nth-child(5)::before { content: "\5099\8A3B"; } /* 備註 */
  :lang(zh-Hans) .vp-doc .badend-list tr > :nth-child(4)::before { content: "\8FBE\6210\6761\4EF6"; } /* 达成条件 */
  :lang(zh-Hans) .vp-doc .badend-list tr > :nth-child(5)::before { content: "\5907\6CE8"; } /* 备注 */
  .vp-doc .badend-list tr > .bd-empty { display: none; }

  /* 收起：描述、條件、備註都不顯示 */
  .vp-doc .badend-list tr:has(.bd-toggle:not([open])) > :nth-child(n+3) { display: none; }

  /* 點卡片哪裡都能開合：用 <summary> 的 ::before 蓋滿整張卡片（點 ::before 就是點 <summary>）。
     <summary> 的上下外距一定要歸零：VitePress 有 .vp-doc summary { margin: 16px 0 }，
     之前直接把 <summary> 設成 position: absolute; inset: 0 時被這 16px 擠成一行高（12-21 查到），
     卡片上下緣點了沒反應、箭頭也跟著跑到下緣。
     編號的連結和展開後的描述、條件、備註墊在 ::before 上面，點得到、選得到字 */
  .vp-doc .badend-list .bd-toggle > summary {
    display: block;
    height: 0;
    margin: 0;
    padding: 0;
    list-style: none;
  }
  .vp-doc .badend-list .bd-toggle > summary::-webkit-details-marker { display: none; }
  .vp-doc .badend-list .bd-toggle > summary::before {
    content: "";
    position: absolute;
    inset: 0;
    z-index: 1;
    cursor: pointer;
    border-radius: 10px;
  }
  .vp-doc .badend-list .bd-toggle > summary::after {
    content: "";
    position: absolute;
    top: 20px;
    right: 16px;
    width: 8px;
    height: 8px;
    border-right: 2px solid var(--vp-c-text-3);
    border-bottom: 2px solid var(--vp-c-text-3);
    transform: rotate(45deg);
    transition: transform 0.2s;
  }
  .vp-doc .badend-list .bd-toggle[open] > summary::after { top: 24px; transform: rotate(-135deg); }
  .vp-doc .badend-list tr > :nth-child(1) a,
  .vp-doc .badend-list tr > :is(:nth-child(3), :nth-child(4), :nth-child(5)) {
    position: relative;
    z-index: 2;
  }
}
</style>
