---
title: 生死簿 (バッドエンド)
description: バッドエンド整理
aside: true
outline: [2, 3]
sidebar: true
borderless: true
tags:
    - end
    - badend
    - エンディング
    - 生死簿
---

# {{ $frontmatter.title }}

:::danger ネタバレ注意  
本ページには重大なネタバレが含まれています。ゲーム体験が損なわれるのを避けたい場合は、すぐに離脱してください。
:::

## ネタバレ防止：唐嬌嬌がお出迎え

<p align="center"><img height="300" width="300" src="/images/characters/big_trainee_girl_1/jojo.webp"></p>

## 生死簿一覧

<div class="badend-list">

<div class="bd-bar"><input class="bd-search" type="text" placeholder="番号・名称・キーワードで検索" autocomplete="off" enterkeyhint="search" @input="onSearch" @compositionend="onSearch"><details class="bd-jump"><summary>移動</summary><div class="bd-jump-menu" @click="closeJumpMenu"><a href="#生死簿-No.1">1〜10</a><a href="#生死簿-No.11">11〜20</a><a href="#生死簿-No.21">21〜30</a><a href="#生死簿-No.31">31〜40</a><a href="#生死簿-No.41">41〜50</a><a href="#生死簿-No.51">51〜60</a><a href="#生死簿-No.61">61〜70</a><a href="#生死簿-No.71">71〜80</a><a href="#生死簿-No.81">81〜90</a><a href="#生死簿-No.91">91〜100</a><a href="#生死簿-No.101">101〜110</a><a href="#生死簿-No.111">111〜120</a><a href="#生死簿-No.121">121〜122</a></div></details><button type="button" class="bd-clear" @click="clearSearch">クリア</button></div>

<table>
<thead>
    <tr>
        <th>番号</th>
        <th>エンディング名</th>
        <th>エンディング説明文</th>
        <th>達成条件</th>
        <th>備考</th>
    </tr>
</thead>
<tbody>
    <tr>
        <td id="生死簿-No.1">
            <details class="bd-toggle"><summary aria-label="展開または折りたたみ"></summary></details>
            <BadendIcon :no="1">生死簿 No.1</BadendIcon>
        </td>
        <td>
            斬死 (砍死)
        </td>
        <td>
            斬られて、血が流れて、それから死んだ。
        </td>
        <td>
            初対面・葉家兄妹イベント中の他の戦闘で敗北した場合はすべて発生<br>
            南宮家への祝儀を仇敵に贈った後に続く戦闘での敗北 など
        </td>
        <td class="bd-empty">
            -
        </td>
    </tr>
    <tr>
        <td id="生死簿-No.2">
            <details class="bd-toggle"><summary aria-label="展開または折りたたみ"></summary></details>
            <BadendIcon :no="2">生死簿 No.2</BadendIcon>
        </td>
        <td>
            転落死 (摔死)
        </td>
        <td>
            重力と大地が手を組み、あなたを謀殺した。
        </td>
        <td>
            1.崖に登って眺望し、「休息する」を選んだ後の判定に失敗する<br>
            2.女弟子室の待ち伏せで、<Girl0Icon>唐黙鈴</Girl0Icon>に窓から谷へ突き落とされる<br>
            3.第一年五月下旬までに裏山の薪拾いイベントが発生した場合（低確率）
        </td>
        <td class="bd-empty">
            -
        </td>
    </tr>
    <tr>
        <td id="生死簿-No.3">
            <details class="bd-toggle"><summary aria-label="展開または折りたたみ"></summary></details>
            <BadendIcon :no="3">生死簿 No.3</BadendIcon>
        </td>
        <td>
            人の世を憎む、世が我を憎むごとく (我憎惡著人間，一如人間憎惡我)
        </td>
        <td>
            命には耐えられぬほどの軽さがある。<br>心が果てまで傷つき、生きる望みも尽きたなら、死の何を恐れよう？
        </td>
        <td>
            現在のバージョンでは発生不可（ゲーム内に発生箇所がない）
        </td>
        <td class="bd-empty">
            -
        </td>
    </tr>
    <tr>
        <td id="生死簿-No.4">
            <details class="bd-toggle"><summary aria-label="展開または折りたたみ"></summary></details>
            <BadendIcon :no="4">生死簿 No.4</BadendIcon>
        </td>
        <td>
            毒死
        </td>
        <td>
            毒に中って死んだ。
        </td>
        <td>
            <li>煉丹房の<MarkdownWrapper>[唐錚との初対面](/ja/event/simple/1-04-1-初識唐錚)</MarkdownWrapper>で👉「死にに来たんだよ、悪いか？」を選択</li>
            <li>いずれかの<MarkdownWrapper>[定期段階試験](/ja/event/simple/1-07-3-唐門段考)</MarkdownWrapper>で、🚩二師兄が試験官、対決に敗北し、ダイスで【🎲＜10 怪しい薬】が出る。</li>
            <li>
                崆峒留学ルートの江陵大戦後の<MarkdownWrapper>[唐門に帰還](/ja/event/simple/2-10-1-返回唐門)</MarkdownWrapper>で、
                🚩<MarkdownWrapper>[郁竹同行](/ja/event/simple/2-10-1-啟程返唐#郁竹同行)</MarkdownWrapper>がなく、<br>
                唐錚好感≧35（<Girl0Icon>唐黙鈴</Girl0Icon>好感≧35の場合は👉「二師兄との公務を優先する。」を選ぶ必要がある）、<br>
                かつ性情≤40で、さらに👉「この場で死ぬ」を選び、発生した二師兄との対決に敗北する。
            </li>
        </td>
        <td class="bd-empty">
            -
        </td>
    </tr>
    <tr>
        <td id="生死簿-No.5">
            <details class="bd-toggle"><summary aria-label="展開または折りたたみ"></summary></details>
            <BadendIcon :no="5">生死簿 No.5</BadendIcon>
        </td>
        <td>
            脳天炸裂 (爆頭)
        </td>
        <td>
            頭蓋が弾け飛んだ。現場は凄惨の一言である。
        </td>
        <td>
            1.<MarkdownWrapper>[葉氏兄妹との初対面](/ja/event/simple/1-04-3-初遇葉氏兄妹)</MarkdownWrapper>の船上で「とぼける。」を選び、続く🎲天運「嘘をつく」に失敗する<br>
            2.<Girl0Icon>唐黙鈴</Girl0Icon>の比武招親夜間に金烏上人襲来。「寄ってたかって殴る」を選択、団戦勝利後、追撃の最初の決闘で鉄拳弟子に敗北して逃亡に失敗（崆峒派への留学ができず、かつ鉄拳門入門もなく、唐黙鈴・葉雲舟・瑞笙が同行下山していない場合のみ）<br>
            3.青城留学ルートの終盤、<MarkdownWrapper>[青城からの脱出](/ja/event/simple/2-11-3-逃離青城)</MarkdownWrapper>でダイスが仙姑の待ち伏せになり、対決に敗北する<br>
        </td>
        <td>
            <b>元ネタ：</b>FPS ゲームのヘッドショット（頭部への一撃必殺）を指す。
        </td>
    </tr>
    <tr>
        <td id="生死簿-No.6">
            <details class="bd-toggle"><summary aria-label="展開または折りたたみ"></summary></details>
            <BadendIcon :no="6">生死簿 No.6</BadendIcon>
        </td>
        <td>
            <ruby>小師妹<rt>しょうしまい</rt></ruby>は誰にもいじめさせない (誰也別想欺負我<Girl0Icon>小師妹</Girl0Icon>)
        </td>
        <td>
            <Girl0Icon><ruby>小師妹<rt>しょうしまい</rt></ruby></Girl0Icon>を守るため、あなたは身を挺して一度きりの英雄になった。<br>
            誰に知られずとも、悔いのない死だった。
        </td>
        <td>
            初対面・葉家兄妹イベントで彼らに口で応戦し、判定で80以上を出してはったりが通った後、閻関三煞との戦闘で敗北するか体力が低い状態になる
        </td>
        <td class="bd-empty">
            -
        </td>
    </tr>
    <tr>
        <td id="生死簿-No.7">
            <details class="bd-toggle"><summary aria-label="展開または折りたたみ"></summary></details>
            <BadendIcon :no="7">生死簿 No.7</BadendIcon>
        </td>
        <td>
            <ruby>屁力焦蛙<rt>プリキュア</rt></ruby>
        </td>
        <td>
            これほど悪辣な武功は見たことがない。恐れ入った、お見それした。
        </td>
        <td>
            第1年4月上旬に厨房で<MarkdownWrapper>[唐布衣](/ja/people/characters/brother1)</MarkdownWrapper>と出くわし、ダイスで「驚き死ぬ」を引く
        </td>
        <td>
            <b>元ネタ：</b>『チャーリーズ・エンジェル』の台湾版タイトル『霹靂嬌娃』との言葉遊び
        </td>
    </tr>
    <tr>
        <td id="生死簿-No.8">
            <details class="bd-toggle"><summary aria-label="展開または折りたたみ"></summary></details>
            <BadendIcon :no="8">生死簿 No.8</BadendIcon>
        </td>
        <td>
            我、<ruby>唐門<rt>とうもん</rt></ruby>の谷底にあり (我在唐門谷底)
        </td>
        <td>
            ――挽き肉の形で。
        </td>
        <td>
            裏山の薪拾いイベント（転落による）<br>
            <Girl0Icon>唐黙鈴</Girl0Icon>の嫁入り後、女弟子室で低心相のときに発生
        </td>
        <td>
            <b>元ネタ：</b>『神鵰侠侶』第38回【生死茫茫】<br>
            「我在絶情谷底」より
        </td>
    </tr>
    <tr>
        <td id="生死簿-No.9">
            <details class="bd-toggle"><summary aria-label="展開または折りたたみ"></summary></details>
            <BadendIcon :no="9">生死簿 No.9</BadendIcon>
        </td>
        <td>
            失踪ごっこ (搞失蹤)
        </td>
        <td>
            あなたは姿をくらまし、誰にも見つけてもらえなかった。<br>
            まあいい、どうせあなたの気持ちなど誰も気にしていない。
        </td>
        <td>
            裏山の薪拾いで路人武侠との戦闘に敗北する
        </td>
        <td class="bd-empty">
            -
        </td>
    </tr>
    <tr>
        <td id="生死簿-No.10">
            <details class="bd-toggle"><summary aria-label="展開または折りたたみ"></summary></details>
            <BadendIcon :no="10">生死簿 No.10</BadendIcon>
        </td>
        <td>
            <ruby>小師妹<rt>しょうしまい</rt></ruby>の制裁 (<Girl0Icon>小師妹</Girl0Icon>的制裁)
        </td>
        <td>
            <Girl0Icon><ruby>小師妹<rt>しょうしまい</rt></ruby></Girl0Icon>は心優しく、めったに人の命を取ったりしない。<br>
            あなたはきっと、天も許さぬ何かをしでかしたのだろう。
        </td>
        <td>
            第一回段階試験に敗北<br>
            貢献度50未満かつ道徳が悪人レベル、選択肢で「全て俺のせい」を選択
        </td>
        <td class="bd-empty">
            -
        </td>
    </tr>
    <tr>
        <td id="生死簿-No.11">
            <details class="bd-toggle"><summary aria-label="展開または折りたたみ"></summary></details>
            <BadendIcon :no="11">生死簿 No.11</BadendIcon>
        </td>
        <td>
            袋叩き死 (圍毆致死)
        </td>
        <td>
            寄ってたかって殴られ、死んだ。
        </td>
        <td>
            祝儀で南宮家の仇敵を殺す方を選んだ後、江陵の街を散策中にダイスで「知り合い」を引き（辛儒師姉のアルバイトイベントが発生）、丐幇との決闘に敗北する<br>
            廃寺ルートの<MarkdownWrapper>[唐門の迎撃](/ja/event/simple/2-08-2-唐門迎敵)</MarkdownWrapper>イベントで煉丹房の防衛に敗北した場合も発生
        </td>
        <td class="bd-empty">
            -
        </td>
    </tr>
    <tr>
        <td id="生死簿-No.12">
            <details class="bd-toggle"><summary aria-label="展開または折りたたみ"></summary></details>
            <BadendIcon :no="12">生死簿 No.12</BadendIcon>
        </td>
        <td>
            一刀両断 (一刀兩斷)
        </td>
        <td>
            あなたに分身の術が使えたとは。
        </td>
        <td>
            <li><Girl3Icon>小梅</Girl3Icon>との初対面・<Girl3Icon>小梅</Girl3Icon>の案内シナリオが終わった後に続く崆峒派チーム戦で敗北する。</li>
            <li><MarkdownWrapper>[剣閣の来訪](/ja/event/simple/3-01-2-劍閣到訪)</MarkdownWrapper>で、👉「誰が無事に帰れると言った」を選び、鉄飛龍との決闘に敗北する。</li>
        </td>
        <td class="bd-empty">
            -
        </td>
    </tr>
    <tr>
        <td id="生死簿-No.13">
            <details class="bd-toggle"><summary aria-label="展開または折りたたみ"></summary></details>
            <BadendIcon :no="13">生死簿 No.13</BadendIcon>
        </td>
        <td>
            強盗殺人 (謀財害命)
        </td>
        <td>
            無残に殺されたばかりか、財布まで残らず持ち去られた。
        </td>
        <td>
            1. 崆峒派の賭場で累計5000元勝った後に発生する強奪イベントで金を渡さず、戦闘で敗北する<br>
            2. 崆峒派留学で玄功門に入門し、小梅の崆峒派案内で玄功洞にて魏菊と出会ったとき「魏菊側につく」を選び、その後の玄功弟子との決闘で敗北する（脈絡が全く不明、バグの疑い）<br>
            3. 青城留学ルートの終盤、<MarkdownWrapper>[青城からの脱出](/ja/event/simple/2-11-3-逃離青城)</MarkdownWrapper>の夜番で山賊に遭遇して敗北する<br>
        </td>
        <td class="bd-empty">
            -
        </td>
    </tr>
    <tr>
        <td id="生死簿-No.14">
            <details class="bd-toggle"><summary aria-label="展開または折りたたみ"></summary></details>
            <BadendIcon :no="14">生死簿 No.14</BadendIcon>
        </td>
        <td>
            殴殺 (活活打死)
        </td>
        <td>
            手合わせに怪我はつきもの。相手も命まで取る気はなかったが、<br>
            あなたを殴る手応えがあまりに良く、うっかり二百発ほど余計に殴ってしまった。<br>
            まさか途中で事切れるとは。俺のせいじゃないぞ。
        </td>
        <td>
            崆峒派留学中に賭博の闘技場でやられる；<br>
            崆峒派留学中の休息時に他派弟子との喧嘩で敗北する
        </td>
        <td class="bd-empty">
            -
        </td>
    </tr>
    <tr>
        <td id="生死簿-No.15">
            <details class="bd-toggle"><summary aria-label="展開または折りたたみ"></summary></details>
            <BadendIcon :no="15">生死簿 No.15</BadendIcon>
        </td>
        <td>
            身から出た錆 (自食惡果)
        </td>
        <td>
            一つの山に二匹の虎は住めない。<ruby>飛天門<rt>ひてんもん</rt></ruby>に「神仙下凡」は一人で足りる。<br>
            来世で自慢話をする時は、言い回しに気をつけることだ。
        </td>
        <td>
            崆峒派留学中に飛天殿でランダムに発生
        </td>
        <td class="bd-empty">
            -
        </td>
    </tr>
    <tr>
        <td id="生死簿-No.16">
            <details class="bd-toggle"><summary aria-label="展開または折りたたみ"></summary></details>
            <BadendIcon :no="16">生死簿 No.16</BadendIcon>
        </td>
        <td>
            恋敵の凶刃 (被情敵殺死)
        </td>
        <td>
            嫉妬に狂った恋敵に殺された。
        </td>
        <td>
            1.崆峒派留学中に<Girl3Icon>小梅</Girl3Icon>と仲良くなりすぎ、決闘で敗北する<br>
            2.崆峒派留学中に<Girl6Icon>郁竹</Girl6Icon>と初めて出会い、奪魄弟子との決闘で敗北する<br>
            3.崆峒派留学中の<MarkdownWrapper>[大鉄舗の盗難](/ja/event/simple/2-03-3-大鐵鋪遭竊#逮到王五)</MarkdownWrapper>で、👉「真ん中のやつを追う」を選んで【🎲≥50 捕まえた】を出し、決闘で敗北する
        </td>
        <td class="bd-empty">
            -
        </td>
    </tr>
    <tr>
        <td id="生死簿-No.17">
            <details class="bd-toggle"><summary aria-label="展開または折りたたみ"></summary></details>
            <BadendIcon :no="17">生死簿 No.17</BadendIcon>
        </td>
        <td>
            晴らせぬ冤 (含冤莫白)
        </td>
        <td>
            訳も分からぬまま死んだ。<br>
            目を閉じる瞬間まで、相手の殺意がどこから来たのか知る由もなかった。
        </td>
        <td>
            外出して街を散策中、錦香宮の者との決闘に敗北して殺される
        </td>
        <td class="bd-empty">
            -
        </td>
    </tr>
    <tr>
        <td id="生死簿-No.18">
            <details class="bd-toggle"><summary aria-label="展開または折りたたみ"></summary></details>
            <BadendIcon :no="18">生死簿 No.18</BadendIcon>
        </td>
        <td>
            釜茹で (被燙死)
        </td>
        <td>
            不注意で煮え立つ鍋に突き落とされ、<br>
            <ruby>経穴<rt>けいけつ</rt></ruby>を突かれて起き上がることもできず、生きたまま茹で上がった。
        </td>
        <td>
            茶屋でのアルバイト中にランダムで客が騒ぎを起こし、「対戦する」を選んで決闘に敗北する
        </td>
        <td>
            一言<MarkdownWrapper>||あなたは大人になった||</MarkdownWrapper>と付け加えたくなる
        </td>
    </tr>
    <tr>
        <td id="生死簿-No.19">
            <details class="bd-toggle"><summary aria-label="展開または折りたたみ"></summary></details>
            <BadendIcon :no="19">生死簿 No.19</BadendIcon>
        </td>
        <td>
            口封じ (殺人滅口)
        </td>
        <td>
            見てはならぬ出来事と、会ってはならぬ人物に行き合わせ、口を封じられた。
        </td>
        <td>
            <li>
                🚩<MarkdownWrapper>[留学について](/ja/event/simple/2-02-1-留學討論)</MarkdownWrapper>で崆峒派へ留学。
                <MarkdownWrapper>[江陵決戦の前夜](/ja/event/simple/2-10-1-江陵決戰前夜)</MarkdownWrapper>で
                南宮横と城を出ず、眠れないときに「拳法の稽古で気晴らしをする」を選ぶ。<br>
                「想い人が<Girl3Icon>虞小梅</Girl3Icon>かつ🚩<MarkdownWrapper>[南宮への急援](/ja/event/simple/2-08-1-馳援南宮)</MarkdownWrapper>で小梅に見送られている、または処世＜40」を満たし、<br>
                さらに「🚩<MarkdownWrapper>[葉氏の行方をめぐる騒動](/ja/event/simple/1-08-1-葉氏行蹤風波)</MarkdownWrapper>で葉氏兄妹を受け入れておらず、
                かつ心相＞30、かつ虞小梅好感＜20、かつ技能<MarkdownWrapper>[『思想戦』](/ja/system/skill#思想戰)</MarkdownWrapper>がない」を満たす。<br>
                ダイスで【🎲≥80 待ち伏せしていた女飛賊「ぐあっ！」】を出し、対決が発生したあと、5ターン目の引き分け判定より前に敗北する。
            </li>
            <li><MarkdownWrapper>[廃寺の密謀](/ja/event/simple/2-08-2-破廟密謀)</MarkdownWrapper>イベント中にある複数の殺される結末を参照。<br></li>
        </td>
        <td class="bd-empty">
            -
        </td>
    </tr>
    <tr>
        <td id="生死簿-No.20">
            <details class="bd-toggle"><summary aria-label="展開または折りたたみ"></summary></details>
            <BadendIcon :no="20">生死簿 No.20</BadendIcon>
        </td>
        <td>
            破裂死 (爆體而亡)
        </td>
        <td>
            何かが、溢れ出した。
        </td>
        <td>
            1. 江陵攻城イベントで想い人が<Girl7Icon>魏菊</Girl7Icon>のとき、王二壮が戦いを挑んできた場面でダイスが「まずい人物が出てきた」になると、
            趙活が二撃目の掌を受ける。<Girl7Icon>小菊</Girl7Icon>の運功治療を受けることを選び、
            ダイスが<80：爆体して死亡（基本上限40、内功が加算）<br>
            2. 🚩「夏侯蘭に師事」(<MarkdownWrapper>[衣服が盗まれる](/ja/event/simple/2-04-1-衣服遭竊)</MarkdownWrapper>参照)の状態で、
                奪魄森林の<MarkdownWrapper>[「心を集中させるのを手伝う」](/ja/event/simple/2-04-1-助你收心)</MarkdownWrapper>イベントで「蚊虫で心を鍛える」段階に進み、
                さらにダイスで【＜20 走火入魔】を出す<br>
            3. <MarkdownWrapper>[「雲裳と結ばれる」](/ja/event/simple/3-05-1-雲裳結緣)</MarkdownWrapper>の子イベント
                <MarkdownWrapper>[「山道の戦い」](/ja/event/simple/3-05-1-山道之戰)</MarkdownWrapper>で、
                鉄冠道人と内力比べをする際、ダイスで【🎲＜40 死】を出す<br>
        </td>
        <td class="bd-empty">
            -
        </td>
    </tr>
    <tr>
        <td id="生死簿-No.21">
            <details class="bd-toggle"><summary aria-label="展開または折りたたみ"></summary></details>
            <BadendIcon :no="21">生死簿 No.21</BadendIcon>
        </td>
        <td>
            山中の法度 (山中法度)
        </td>
        <td>
            <ruby>崆峒<rt>こうどう</rt></ruby>派の理不尽な掟が、あなたの命を奪った。
        </td>
        <td>
            江陵攻城イベントで想い人が<Girl7Icon>魏菊</Girl7Icon>のとき、王二壮が戦いを挑んできた場面でダイスが「まずい人物が出てきた」になると趙活が二撃目の掌を受ける。<Girl7Icon>小菊</Girl7Icon>の運功治療を受けることを選び、治療中のダイスで≧80（基本上限40、内功が加算）を出して鉄琵琶功を習得。その後のイベントで崆峒派弟子にならないことを選び、決闘に敗北する
        </td>
        <td>
            法度 = 規則
        </td>
    </tr>
    <tr>
        <td id="生死簿-No.22">
            <details class="bd-toggle"><summary aria-label="展開または折りたたみ"></summary></details>
            <BadendIcon :no="22">生死簿 No.22</BadendIcon>
        </td>
        <td>
            乱戦で踏み殺される (亂戰中被踐踏而死)
        </td>
        <td>
            死ぬのは勝手だが、あなたを踏んで足を挫いた人がいる。迷惑な話だ。
        </td>
        <td>
            現在のバージョンでは発生不可（体験版の練功塔に関連するイベント）
        </td>
        <td>
            いや本当に悪質だ<br>
            開発者の意地悪さは本当に上手だ。
        </td>
    </tr>
    <tr>
        <td id="生死簿-No.23">
            <details class="bd-toggle"><summary aria-label="展開または折りたたみ"></summary></details>
            <BadendIcon :no="23">生死簿 No.23</BadendIcon>
        </td>
        <td>
            公私混同の踏み付け (被公報私仇活活踩死)
        </td>
        <td>
            日頃から、行いを改めておけと言ったのに。
        </td>
        <td>
            現在のバージョンでは発生不可（体験版の練功塔に関連するイベント）
        </td>
        <td>
            上の句：普段からいい人になれ<br>
            下の句：私怨で踏み潰す<br>
            横幅：悪性が直らない奴
        </td>
    </tr>
    <tr>
        <td id="生死簿-No.24">
            <details class="bd-toggle"><summary aria-label="展開または折りたたみ"></summary></details>
            <BadendIcon :no="24">生死簿 No.24</BadendIcon>
        </td>
        <td>
            <ruby>小梅<rt>しゃおめい</rt></ruby>の千里追撃 (<Girl3Icon>小梅</Girl3Icon>的千里追殺)
        </td>
        <td>
            つまるところ、最初からこの人を怒らせてはいけなかったのだ。
        </td>
        <td>
            現在のバージョンでは発生不可（体験版の練功塔に関連するイベント）
        </td>
        <td>
            <Girl3Icon>小梅</Girl3Icon>はこのゲームのクレイジーキャラで、<br>
            時々まともな人間になる。
        </td>
    </tr>
    <tr>
        <td id="生死簿-No.25">
            <details class="bd-toggle"><summary aria-label="展開または折りたたみ"></summary></details>
            <BadendIcon :no="25">生死簿 No.25</BadendIcon>
        </td>
        <td>
            見栄っ張りの最期 (假掰致死)
        </td>
        <td>
            あの手の下手な嘘は、軽々しく口にすれば代償を払うことになる。<br>
            命は尊い。ただし、あなたのは少しばかり安かった。
        </td>
        <td>
            現在のバージョンでは発生不可（体験版の練功塔に関連するイベント）
        </td>
        <td>
            <b>元ネタ：</b>ハンガリーの詩人ペトラーイの詩句：「人生誠に貴し、愛情はさらに高し」
        </td>
    </tr>
    <tr>
        <td id="生死簿-No.26">
            <details class="bd-toggle"><summary aria-label="展開または折りたたみ"></summary></details>
            <BadendIcon :no="26">生死簿 No.26</BadendIcon>
        </td>
        <td>
            馬に踏まれて (被馬踩死)
        </td>
        <td>
            馬に踏まれて死んだ。
        </td>
        <td>
            崆峒派に留学し、江陵囲城の終了後、<MarkdownWrapper>[江陵からの帰途](/ja/event/simple/2-10-1-江陵歸途)</MarkdownWrapper>の大地図移動で発生する落馬イベントで【🎲＜10 死人が出た】を出す
        </td>
        <td class="bd-empty">
            -
        </td>
    </tr>
    <tr>
        <td id="生死簿-No.27">
            <details class="bd-toggle"><summary aria-label="展開または折りたたみ"></summary></details>
            <BadendIcon :no="27">生死簿 No.27</BadendIcon>
        </td>
        <td>
            恋路の邪魔の末路 (妨礙別人談戀愛被打死)
        </td>
        <td>
            あなたは人に、深い情を断ち切ることを強いた。<br>
            それで手加減してもらえるとでも思ったのか？
        </td>
        <td>
            第二年十二月下旬に掌門好感＜30かつ唐錚好感≧30で「下山して門人を集める」を選び、2人目の唐門女弟子でダイスが<80（決裂した）になり、戦闘で敗北する
        </td>
        <td class="bd-empty">
            -
        </td>
    </tr>
    <tr>
        <td id="生死簿-No.28">
            <details class="bd-toggle"><summary aria-label="展開または折りたたみ"></summary></details>
            <BadendIcon :no="28">生死簿 No.28</BadendIcon>
        </td>
        <td>
            痴話喧嘩の拳剣合璧 (被吵架情侶拳劍合璧打死)
        </td>
        <td>
            あなたを打ち殺したあと、二人は仲直りした。
        </td>
        <td>
            第二年十二月下旬に掌門好感＜30で「下山して門人を集める」を選び、2人目の唐門女弟子でダイスが≧80になる（名声≦19が必要）
        </td>
        <td>
            <MarkdownWrapper>~~だがあなたは死んだ。~~君はいい人だった</MarkdownWrapper>
        </td>
    </tr>
    <tr>
        <td id="生死簿-No.29">
            <details class="bd-toggle"><summary aria-label="展開または折りたたみ"></summary></details>
            <BadendIcon :no="29">生死簿 No.29</BadendIcon>
        </td>
        <td>
            丹炉の贄 (被煉死)
        </td>
        <td>
            炉に投げ込まれ、生きたまま煉り上げられた。<br>
            出来上がった丹薬は川に撒かれ、魚の餌になった。
        </td>
        <td>
            第二年十二月下旬に掌門好感＜40かつ唐錚好感≧30で「煉丹房の番をする」を選び、イベントのダイスで「主炉を開けてみる！」を引く
        </td>
        <td>
            <MarkdownWrapper>~~舎利が出なかった。~~</MarkdownWrapper><br>
            これは火葬と言えるかもしれない、屈原のネタかもしれない。<br>
            とにかく、作られた丹薬も誰も食べない。<MarkdownWrapper>~~誰もあなたを愛していない~~</MarkdownWrapper>
        </td>
    </tr>
    <tr>
        <td id="生死簿-No.30">
            <details class="bd-toggle"><summary aria-label="展開または折りたたみ"></summary></details>
            <BadendIcon :no="30">生死簿 No.30</BadendIcon>
        </td>
        <td>
            門戸の粛清 (清理門戶)
        </td>
        <td>
            <ruby>唐門<rt>とうもん</rt></ruby>の裏切り者。死してなお余りある罪だ。
        </td>
        <td>
            1. <MarkdownWrapper>[廃寺の密謀](/ja/event/simple/2-08-2-破廟密謀)</MarkdownWrapper>イベント中、唐門を攻撃することを選択して敗北する<br>
            2. 第二年十二月下旬の広州唐門襲来で唐門を裏切り（道徳が悪人以下）、掌門か<Girl0Icon>唐黙鈴</Girl0Icon>に殺される
        </td>
        <td>
            <MarkdownWrapper>~~幸いなことにあなたは唐老魔が隠退した時代に生まれた。~~</MarkdownWrapper>
        </td>
    </tr>
    <tr>
        <td id="生死簿-No.31">
            <details class="bd-toggle"><summary aria-label="展開または折りたたみ"></summary></details>
            <BadendIcon :no="31">生死簿 No.31</BadendIcon>
        </td>
        <td>
            喧嘩沙汰の死 (鬥毆致死)
        </td>
        <td>
            路上の喧嘩で命を落とした。闘殺ゆえ罪は軽く、<ruby>江湖<rt>こうこ</rt></ruby>の揉め事とあって役所も見て見ぬふり。<br>
            下手人は咎めも受けず、名もなきあなたを打ち殺した晩も、飯をうまそうに平らげた。
        </td>
        <td>
            第三年一月上旬に唐布衣と下山し、飛石幇へ向かう途中の旅館で発生。旅館で「休息する」を選び、最初の路人武侠との戦闘に敗北する
        </td>
        <td class="bd-empty">
            -
        </td>
    </tr>
    <tr>
        <td id="生死簿-No.32">
            <details class="bd-toggle"><summary aria-label="展開または折りたたみ"></summary></details>
            <BadendIcon :no="32">生死簿 No.32</BadendIcon>
        </td>
        <td>
            鶏ももに殺されて (被雞腿殺死)
        </td>
        <td>
            達人の手にかかれば、そこらの草木さえ敵を制する武器となる。まして鶏ももなら尚更だ。<br>
            あなたの死は、八百年あまり後世の笑い草になった。
        </td>
        <td>
            第三年一月上旬に唐布衣と下山し、唐布衣と飛石幇主のダイスで「ちょっと危険な絶招」が出た後、帰路の旅館で「唐布衣がそわそわしている」を選ぶ（唐布衣好感≧40が必要）。ダイス（<Girl8Icon>龍湘</Girl8Icon>好感≧20のときのみ発生）で≧50「あなた：仕方ない、俺に任せろ」（基本上限50、<Girl8Icon>龍湘</Girl8Icon>好感が加算）を出し、弁舌＜40だと<Girl8Icon>龍湘</Girl8Icon>に鶏ももで刺し殺される<br>
        </td>
        <td>
            <MarkdownWrapper>宋朝末年の800年後はだいたい~~西暦2000年~~くらいだ。</MarkdownWrapper>
        </td>
    </tr>
    <tr>
        <td id="生死簿-No.33">
            <details class="bd-toggle"><summary aria-label="展開または折りたたみ"></summary></details>
            <BadendIcon :no="33">生死簿 No.33</BadendIcon>
        </td>
        <td>
            <ruby>龍湘<rt>りゅうしょう</rt></ruby>の誤殺 (被<Girl8Icon>龍湘</Girl8Icon>誤殺)
        </td>
        <td>
            まさかあの剣を受け止められないとは、<Girl8Icon>龍湘</Girl8Icon>は夢にも思わなかった。
        </td>
        <td>
            第三年一月上旬に唐布衣と下山し、旅館で「修行したい」を選んで<Girl8Icon>龍湘</Girl8Icon>との決闘に敗北する
        </td>
        <td class="bd-empty">
            -
        </td>
    </tr>
    <tr>
        <td id="生死簿-No.34">
            <details class="bd-toggle"><summary aria-label="展開または折りたたみ"></summary></details>
            <BadendIcon :no="34">生死簿 No.34</BadendIcon>
        </td>
        <td>
            へぼ死に (爛死)
        </td>
        <td>
            あなたの<ruby>武功<rt>ぶこう</rt></ruby>があまりに拙く、<ruby>大師兄<rt>だいしけい</rt></ruby>はてっきり凌げるものと思っていた。<br>
            救おうとした時には、もう間に合わなかった。
        </td>
        <td>
            第三年一月上旬に唐布衣と下山し、大地図で遭遇した戦闘の後に死亡する
        </td>
        <td>
            唐布衣も面白い人だな。
        </td>
    </tr>
    <tr>
        <td id="生死簿-No.35">
            <details class="bd-toggle"><summary aria-label="展開または折りたたみ"></summary></details>
            <BadendIcon :no="35">生死簿 No.35</BadendIcon>
        </td>
        <td>
            分かたれて死す (分身而死)
        </td>
        <td>
            左半分は<Girl3Icon>あの娘</Girl3Icon>に、右半分は<Girl8Icon>あちらの娘</Girl8Icon>に。皆に行き渡ってこそ、仲がこじれずに済む。
        </td>
        <td>
            第三年一月上旬に唐布衣と下山し、帰山時に<Girl8Icon>龍湘</Girl8Icon>と<Girl3Icon>小梅</Girl3Icon>に左右から抱きつかれる（<Girl3Icon>小梅</Girl3Icon>が唐門に入門しており、<Girl8Icon>龍湘</Girl8Icon>好感≧40、弁舌≧40が必要）。そのときのダイスで「二人とも手を放さない」を引く（体力≦60が必要。そうでなければダイス自体が発生しない）
        </td>
        <td>
            左右の配置はプレイヤーがストーリーを見る方向によって決まる。
        </td>
    </tr>
    <tr>
        <td id="生死簿-No.36">
            <details class="bd-toggle"><summary aria-label="展開または折りたたみ"></summary></details>
            <BadendIcon :no="36">生死簿 No.36</BadendIcon>
        </td>
        <td>
            怒れる鍛冶屋の鎚 (被憤怒的鐵匠槌死)
        </td>
        <td>
            怒れる鍛冶屋に、鎚で打ち殺された。
        </td>
        <td>
            <li>
                🚩<MarkdownWrapper>[留学について](/ja/event/simple/2-02-1-留學討論)</MarkdownWrapper>で崆峒派に留学し、
                🚩<MarkdownWrapper>[崆峒派への留学](/ja/event/simple/2-03-1-崆峒留學)</MarkdownWrapper>で飛天門に入門。<br>
                🚩<MarkdownWrapper>[鶴が外出する](/ja/event/simple/2-03-2-鶴手出遊)</MarkdownWrapper>で<Girl3Icon>虞小梅</Girl3Icon>と知り合い、好感≥30 で
                2年目7月中旬に<MarkdownWrapper>[「横暴な虞小梅」](/ja/event/simple/2-07-2-惡霸虞小梅)</MarkdownWrapper>が自動発動する。<br>
                イベント中の<MarkdownWrapper>[「翟老漢の登場」](/ja/event/simple/2-07-2-惡霸虞小梅#翟老漢登場)</MarkdownWrapper>で
                【🎲≥50 「証拠はあるが、やっぱり殴って吐かせる」いつもの小梅】を引き、続く決闘で敗北する。
            </li>
            <li>3年目1月上旬に唐布衣と下山し、街へ戻る途中で鍛冶屋との決闘に敗北する（<Girl3Icon>小梅</Girl3Icon>が唐門に加わっていないことが必要）</li>
        </td>
        <td class="bd-empty">
            -
        </td>
    </tr>
    <tr>
        <td id="生死簿-No.37">
            <details class="bd-toggle"><summary aria-label="展開または折りたたみ"></summary></details>
            <BadendIcon :no="37">生死簿 No.37</BadendIcon>
        </td>
        <td>
            女盗賊の待ち伏せ (被<Girl3Icon>女飛賊</Girl3Icon>埋伏刺殺)
        </td>
        <td>
            <Girl3Icon>女盗賊</Girl3Icon>の待ち伏せに遭い、刺し殺された。
        </td>
        <td>
            <Girl3Icon>小梅</Girl3Icon>が唐門に加わっておらず（<Girl3Icon>小梅</Girl3Icon>好感＜20が必要）、唐布衣と下山した帰路で金烏上人に遭遇し、ダイス（<Girl3Icon>小梅</Girl3Icon>好感が加算）で「奴の横の悪い女を殴る」を引き、女飛賊との決闘に敗北する
        </td>
        <td>
            女飛賊はゲーム全体でたった一人。あなたも知ってる、俺も知ってる、独眼竜も知ってる。
        </td>
    </tr>
    <tr>
        <td id="生死簿-No.38">
            <details class="bd-toggle"><summary aria-label="展開または折りたたみ"></summary></details>
            <BadendIcon :no="38">生死簿 No.38</BadendIcon>
        </td>
        <td>
            <ruby>小梅<rt>しゃおめい</rt></ruby>の刺殺 (被<Girl3Icon>小梅</Girl3Icon>刺殺)
        </td>
        <td>
            <Girl3Icon>彼女</Girl3Icon>の瞳の奥より深い暗がりを、あなたは見たことがなかった。
        </td>
        <td>
            崆峒派に留学し、第二年十月下旬に<Girl3Icon>小梅</Girl3Icon>が唐門に加わった状態（<Girl3Icon>小梅</Girl3Icon>好感≧20が必要）で、第三年一月上旬に唐布衣と下山した帰路で金烏上人に遭遇。ダイス（<Girl3Icon>小梅</Girl3Icon>好感が加算）で「奴の横の悪い女を殴る」を引き、<Girl3Icon>小梅</Girl3Icon>との決闘に敗北する（<Girl3Icon>小梅</Girl3Icon>好感＜45が必要）
        </td>
        <td class="bd-empty">
            -
        </td>
    </tr>
    <tr>
        <td id="生死簿-No.39">
            <details class="bd-toggle"><summary aria-label="展開または折りたたみ"></summary></details>
            <BadendIcon :no="39">生死簿 No.39</BadendIcon>
        </td>
        <td>
            巻き添え死 (遭到連累而死)
        </td>
        <td>
            今日は本来、あなたの命日ではなかった。ただ、巻き込まれただけだ。
        </td>
        <td>
            <li>
                🚩<MarkdownWrapper>[留学について](/ja/event/simple/2-02-1-留學討論)</MarkdownWrapper>で崆峒派に留学し、
                <MarkdownWrapper>[郁竹の帰郷](/ja/event/simple/2-04-2-郁竹返家)</MarkdownWrapper>の
                <MarkdownWrapper>[帰郷の道中](/ja/event/simple/2-04-2-返家路程)</MarkdownWrapper>で、
                ランダムで<MarkdownWrapper>[「戦：書生」](/ja/event/simple/2-04-2-返家路程#遇公子熟人)</MarkdownWrapper>
                または<MarkdownWrapper>[「戦：錦香宮弟子」](/ja/event/simple/2-04-2-返家路程#遇錦香弟子)</MarkdownWrapper>が発生して敗北する。
            </li>
            <li><Girl3Icon>小梅</Girl3Icon>が唐門に加わっておらず、第三年一月下旬に唐布衣と下山せず唐布衣の治療を行い (条件は<MarkdownWrapper>[飛侠の帰還](/ja/event/detailed_description/4-02-2-飛俠歸來#唐門に待機)</MarkdownWrapper>を参照)、途中でやめた後、刺客の誰か、または金烏上人に敗北する</li>
        </td>
        <td class="bd-empty">
            -
        </td>
    </tr>
    <tr>
        <td id="生死簿-No.40">
            <details class="bd-toggle"><summary aria-label="展開または折りたたみ"></summary></details>
            <BadendIcon :no="40">生死簿 No.40</BadendIcon>
        </td>
        <td>
            人は財に死す (人為財死)
        </td>
        <td>
            金銭のもつれが招いた、一件の殺人事件であった。
        </td>
        <td>
            <Girl0Icon>唐黙鈴</Girl0Icon>の嫁入りイベント中にダイスで「夜中に自然に目覚める」を引き、外に出て唐門弟子との会話で金を強請り続け、戦闘になるまで要求し続けて敗北する
        </td>
        <td>
            低道徳
        </td>
    </tr>
    <tr>
        <td id="生死簿-No.41">
            <details class="bd-toggle"><summary aria-label="展開または折りたたみ"></summary></details>
            <BadendIcon :no="41">生死簿 No.41</BadendIcon>
        </td>
        <td>
            圧死 (遭人活活壓死)
        </td>
        <td>
            <ruby>唐門<rt>とうもん</rt></ruby>の重荷は、あなたには背負いきれなかった。あなたは駱駝に押し潰された、一本の藁だった。
        </td>
        <td>
            <Girl0Icon>唐黙鈴</Girl0Icon>の比武招親イベントで「屋根の上で比武を見る」を選び（<MoodIcon :mood="'high'">高心相</MoodIcon>が必要）、屋根から押し落とされた後のダイスで＜35：圧死（加算値は体力なので、体力＜34のときのみ到達可能）
        </td>
        <td>
            野次馬もいいが、次はやめておけ。
        </td>
    </tr>
    <tr>
        <td id="生死簿-No.42">
            <details class="bd-toggle"><summary aria-label="展開または折りたたみ"></summary></details>
            <BadendIcon :no="42">生死簿 No.42</BadendIcon>
        </td>
        <td>
            宿無し犬の末路 (喪家之犬的末路)
        </td>
        <td>
            あなたに家はない。あなたはずっと前に死んでいて、<br>今日まで生き永らえていたのは、魂の抜けた骸に過ぎなかった。
        </td>
        <td>
            比武招親当夜に金烏上人が襲来する際、<Girl0Icon>唐黙鈴</Girl0Icon>が同行下山し、かつ葉雲舟または瑞笙も同行下山した状態で「寄ってたかって殴る」を選択し、団戦で敗北する。<br>
            • 唐黙鈴同行の条件: 想い人が唐黙鈴、かつ唐黙鈴好感≧50。<br>
            • 葉雲舟同行の条件: <MarkdownWrapper>[葉氏の行方をめぐる騒動](/ja/event/simple/1-08-1-葉氏行蹤風波)</MarkdownWrapper>で葉氏兄妹を受け入れており、かつ<MarkdownWrapper>[唐門の迎撃](/ja/event/simple/2-08-2-唐門迎敵)</MarkdownWrapper>で青城留学を経験していること。<MarkdownWrapper>[葉家兄妹の出発](/ja/event/simple/3-01-1-葉氏兄妹離去)</MarkdownWrapper>で二人を唐門に留め、<MarkdownWrapper>[小師妹の比武招親 前半](/ja/event/simple/3-05-1-師妹招親前半)</MarkdownWrapper>までに想い人を唐黙鈴に変更するか、葉雲裳好感＜50にしておく。<br>
            • 瑞笙の同行の条件: 唐黙鈴が同行し、かつ<MarkdownWrapper>[崆峒派季期試験](/ja/event/simple/2-05-3-崆峒季試)</MarkdownWrapper>で瑞笙と引き分けて「生活双侠」と並び称されていること。<br>
        </td>
        <td>
            この説明文だけ見たら通常エンディングに進んだのかと思う。
        </td>
    </tr>
    <tr>
        <td id="生死簿-No.43">
            <details class="bd-toggle"><summary aria-label="展開または折りたたみ"></summary></details>
            <BadendIcon :no="43">生死簿 No.43</BadendIcon>
        </td>
        <td>
            悪の満つる時 (惡貫滿盈)
        </td>
        <td>
            半生を悪事に費やした。報いが来ないのではない、あなたの「その時」が、来ただけのことだ。
        </td>
        <td>
            1. <Girl0Icon>唐黙鈴</Girl0Icon>の比武招親イベントで現れる選択肢で「寄ってたかって殴る」を選び、敗北する<br>
            2. <MarkdownWrapper>[廃寺の密謀](/ja/event/simple/2-08-2-破廟密謀)</MarkdownWrapper>イベントで「逃げる」を選んで勝利し、道徳<40<br>
        </td>
        <td>
            <b>元ネタ：</b>元・佚名『来生の債』<br>
            道徳が悪人以下かつ<Girl5Icon>夏侯蘭</Girl5Icon>に師事していない場合
        </td>
    </tr>
    <tr>
        <td id="生死簿-No.44">
            <details class="bd-toggle"><summary aria-label="展開または折りたたみ"></summary></details>
            <BadendIcon :no="44">生死簿 No.44</BadendIcon>
        </td>
        <td>
            逃亡失敗 (逃跑失敗被處決)
        </td>
        <td>
            逃亡に失敗し、処刑された。
        </td>
        <td>
            <Girl0Icon>唐黙鈴</Girl0Icon>の比武招親で「寄ってたかって殴る」を選んで勝利し、追撃戦の2人目の飛天弟子か3人目の奪魄弟子との決闘に敗北し、さらに逃亡に失敗する<br>
            ※崆峒派に留学して飛天門か奪魄門に加わっている場合、対応する門派弟子との決闘はスキップされる<br>
            ※同行下山者が2人以上だと2戦目の飛天弟子決闘がスキップされ、3人同行（<Girl0Icon>唐黙鈴</Girl0Icon>・葉雲舟・瑞笙）だと3戦目の奪魄弟子決闘もスキップされる<br>
        </td>
        <td>
            この死に方は普通、戦場で見られるものだ。<br>
        </td>
    </tr>
    <tr>
        <td id="生死簿-No.45">
            <details class="bd-toggle"><summary aria-label="展開または折りたたみ"></summary></details>
            <BadendIcon :no="45">生死簿 No.45</BadendIcon>
        </td>
        <td>
            江湖仇殺令・崆峒 (江湖仇殺令．崆峒)
        </td>
        <td>
            <ruby>崆峒<rt>こうどう</rt></ruby>の敵たるあなたの悪行もついに満ち、誅に伏して果てた。
        </td>
        <td>
            鉄琵琶功を習得しており崆峒派弟子ではない状態で、<Girl0Icon>唐黙鈴</Girl0Icon>の比武招親で「寄ってたかって殴る」を選び、追撃戦の第4関で玄功護法の鞠冬音との決闘に敗北する
        </td>
        <td>
            崆峒四姝に誅されるのを考えてみようか、なかなか爽快ではないか。
        </td>
    </tr>
    <tr>
        <td id="生死簿-No.46">
            <details class="bd-toggle"><summary aria-label="展開または折りたたみ"></summary></details>
            <BadendIcon :no="46">生死簿 No.46</BadendIcon>
        </td>
        <td>
            恐怖死 (恐懼而死)
        </td>
        <td>
            あなたは心の恐怖に打ち勝てなかった。<br>実体なき幻影が果てなく広がるに任せ、息もつけぬまま、ついに呼吸を止められた。
        </td>
        <td>
            <Girl0Icon>唐黙鈴</Girl0Icon>の比武招親の下山イベント<MarkdownWrapper>[金烏との決闘](/ja/event/simple/3-05-1-對決金烏)</MarkdownWrapper>で、以下の流れを満たす:<br>
            1. 同行者がいない（現状は唐黙鈴・葉雲舟が同行可能、スクリプト上は瑞笙の同行も存在する）<br>
            2. 金烏との初戦に敗北する。または勝利した上で🚩「<MarkdownWrapper>[金烏の死んだふりを見ていない](/ja/people/characters/special207_death#見過金烏詐死)</MarkdownWrapper>」かつダイスの結果が【🎲＜90 不意打ちを受ける】<br>
            3. 再戦で金烏に敗北し、選択肢が発生する<br>
            4. 👉「降参する」を選ぶ。または👉「ぶちのめす」を選び、3回のダイスで少なくとも1回【🎲＜50 降参する】が出る<br>
        </td>
        <td>
            要するに「びっくり死」
        </td>
    </tr>
    <tr>
        <td id="生死簿-No.47">
            <details class="bd-toggle"><summary aria-label="展開または折りたたみ"></summary></details>
            <BadendIcon :no="47">生死簿 No.47</BadendIcon>
        </td>
        <td>
            虎の先棒 (為虎作倀)
        </td>
        <td>
            不義を重ねれば自滅は必定。腕がなければ、悪党にすらなれない。
        </td>
        <td>
            <Girl8Icon>龍湘</Girl8Icon>との初対面イベント（鶏を捕まえるイベント）で「鶏を焼く」を選び、相手がクズ男だと判明した後、クズ男に加勢して全真道士と戦い敗北する
        </td>
        <td>
            <b>元ネタ：</b>『左伝』隠公元年
        </td>
    </tr>
    <tr>
        <td id="生死簿-No.48">
            <details class="bd-toggle"><summary aria-label="展開または折りたたみ"></summary></details>
            <BadendIcon :no="48">生死簿 No.48</BadendIcon>
        </td>
        <td>
            他人の因縁に巻き込まれて (捲入別人的恩怨而死)
        </td>
        <td>
            本来あなたには関わりのないこと。自ら首を突っ込んだのだ。
        </td>
        <td>
            <Girl8Icon>龍湘</Girl8Icon>との初対面イベント（鶏を捕まえるイベント）で鶏を焼かないことを選び、クズ男の女に加勢して全真道士と戦い敗北する
        </td>
        <td class="bd-empty">
            -
        </td>
    </tr>
    <tr>
        <td id="生死簿-No.49">
            <details class="bd-toggle"><summary aria-label="展開または折りたたみ"></summary></details>
            <BadendIcon :no="49">生死簿 No.49</BadendIcon>
        </td>
        <td>
            上官螢の制裁 (<Girl4Icon>上官螢</Girl4Icon>的制裁)
        </td>
        <td>
            <Girl4Icon>この娘</Girl4Icon>は怒り心頭、あなたを滅多打ちにしたが、<br>
            打つうち、あなたはぴくりとも動かなくなっていた。
        </td>
        <td>
            彼岸仙香を開発してからさらに鳥水仙まで開発した状態で、<Girl4Icon>上官螢</Girl4Icon>が唐門へ贈り物に来るイベント（門派資産≧-9000、または留学しない場合は二年四月中旬に強制発生）で「香を焚く」→「脅す」を選び、上官螢との決闘に敗北する<br>
        </td>
        <td class="bd-empty">
            -
        </td>
    </tr>
    <tr>
        <td id="生死簿-No.50">
            <details class="bd-toggle"><summary aria-label="展開または折りたたみ"></summary></details>
            <BadendIcon :no="50">生死簿 No.50</BadendIcon>
        </td>
        <td>
            見せしめの片手間殺し (被下馬威隨手殺死)
        </td>
        <td>
            俗物の悪党というものは、脅しのために雑魚や通行人を片手間に殺し、己の残忍さを誇示するものだ。<br>かくして、あなたは殺された。
        </td>
        <td>
            <MarkdownWrapper>[唐惟元](/ja/people/characters/brother4)</MarkdownWrapper>が牛を買うイベントで葉家兄妹を助けており（助けていないと後の選択肢で「二階へ上がる」が選べない）、江湖の噂の後に下山すると武林人士が葉家兄妹を取り囲むイベントが発生。「二階へ上がる」を選び、路人との戦闘に敗北する
        </td>
        <td class="bd-empty">
            -
        </td>
    </tr>
    <tr>
        <td id="生死簿-No.51">
            <details class="bd-toggle"><summary aria-label="展開または折りたたみ"></summary></details>
            <BadendIcon :no="51">生死簿 No.51</BadendIcon>
        </td>
        <td>
            点蒼の剣下に散る (点蒼劍下亡魂)
        </td>
        <td>
            <ruby>点蒼<rt>てんそう</rt></ruby>と<ruby>唐門<rt>とうもん</rt></ruby>に旧怨があることは知っていたはず。<br>刃を交えたからには、その命で相手の剣歴に一筆を添えたとて、恨み言は言えまい。
        </td>
        <td>
            1.葉家兄妹についての江湖の噂を聞いた後に下山すると宿屋で葉家兄妹イベントが発生。「二階へ上がる」か「下で待つ」を選び、その後の点蒼弟子との決闘に敗北する<br>
            ※唐惟元が牛を買うイベントで薬代を出して<Girl2Icon>葉雲裳</Girl2Icon>を救っていなくても発生する。この場合は葉家兄妹との初対面になるが、<Girl2Icon>葉雲裳</Girl2Icon>がいきなり趙活を「趙哥哥」と呼ぶ。バグの疑いあり<br>
            2.<MarkdownWrapper>[「武林大会へ向かう」](/ja/event/simple/3-09-1-前往武林大會)</MarkdownWrapper>の道中前半にランダムで<MarkdownWrapper>[点蒼派との遭遇](/ja/event/simple/3-09-1-遭遇點蒼派)</MarkdownWrapper>が発生し、🚩「宋悲が武林大会に同行」(<MarkdownWrapper>[官兵との遭遇](/ja/event/simple/3-09-1-遭遇官兵)</MarkdownWrapper>参照)が無いときに現れる選択肢で「代表を選び、一対一で勝負する」を選び、決闘に敗北する
        </td>
        <td class="bd-empty">
            -
        </td>
    </tr>
    <tr>
        <td id="生死簿-No.52">
            <details class="bd-toggle"><summary aria-label="展開または折りたたみ"></summary></details>
            <BadendIcon :no="52">生死簿 No.52</BadendIcon>
        </td>
        <td>
            自尽 (自盡死)
        </td>
        <td>
            命は尊い。どうしてそんな狂った考えを起こしたのか？
        </td>
        <td>
            留学せず、唐門を離れて龍淵と千面人魔に出会ったとき、「二人同時に相手をする」を選ぶ
        </td>
        <td>
            <b>元ネタ：</b>ハンガリーの詩人ペトラーイの詩句：「人生誠に貴し、愛情はさらに高し」<br>
            あなたは本当に<Girl8Icon>龍湘姉さん</Girl8Icon>に申し訳ない
        </td>
    </tr>
    <tr>
        <td id="生死簿-No.53">
            <details class="bd-toggle"><summary aria-label="展開または折りたたみ"></summary></details>
            <BadendIcon :no="53">生死簿 No.53</BadendIcon>
        </td>
        <td>
            達人の余波 (高手過招被波及而死)
        </td>
        <td>
            あなたは打たれ弱い安物の家具のように脆く、二度触れられただけで、ばらばらに砕けた。
        </td>
        <td>
            1. <MarkdownWrapper>[四師兄、人手を駆り出す](/ja/event/simple/1-09-2-四師兄抓公差)</MarkdownWrapper>イベント: 唐布衣vs龍湘のときに敗北する<br>
            2. <MarkdownWrapper>[丐幇と嵩山の喧嘩](/ja/event/simple/1-08-3-丐幫與嵩山打架)</MarkdownWrapper>イベントで下山し、和尚と乞食の混戦が終わった後のダイスで「あなたの敗北」を引く<br>
            3. 廃寺で<Girl8Icon>龍湘</Girl8Icon>と初めて出会うイベントで姉弟と呼び合う関係に至らず、その後の<Girl8Icon>龍湘</Girl8Icon>との決闘に敗北する<br>
            4. 留学しない宿屋ルートで唐門を離れて龍淵と千面人魔に出会ったとき、龍淵か千面人魔のどちらかとの決闘に敗北する<br>
            5. 青城留学ルートで、<MarkdownWrapper>[趙逵の登山](/ja/event/simple/2-11-3-趙逵上山)</MarkdownWrapper>の際に道徳＞40で趙逵に引き留められ、趙逵と鄒博が掌を合わせる場面で👉「動く」を選び、さらにダイスが【≧70】封じられた穴道を突破する になる<br>
        </td>
        <td>
            このエンディング説明文は同様に<br>
            <SpecialItemIcon :no="2003">小竹槌背巻</SpecialItemIcon>の使用にも適用される
        </td>
    </tr>
    <tr>
        <td id="生死簿-No.54">
            <details class="bd-toggle"><summary aria-label="展開または折りたたみ"></summary></details>
            <BadendIcon :no="54">生死簿 No.54</BadendIcon>
        </td>
        <td>
            藪医者はあなた (蒙古大夫你)
        </td>
        <td>
            医者が安静にと言ったのは冗談ではない。<br>
            自己流の理屈をこねて勝手に動き回った挙句、これで良かった、もう二度と動かずに済む。
        </td>
        <td>
            千面人魔イベントで宿屋を焼かれた後、「静養しない」を選ぶ
        </td>
        <td>
            よく動いた。次は動くな。
        </td>
    </tr>
    <tr>
        <td id="生死簿-No.55">
            <details class="bd-toggle"><summary aria-label="展開または折りたたみ"></summary></details>
            <BadendIcon :no="55">生死簿 No.55</BadendIcon>
        </td>
        <td>
            日輪に灼かれて (被太陽曬死)
        </td>
        <td>
            <ruby>二師兄<rt>にしけい</rt></ruby>の編み出した血毒により、あなたは直射日光を浴びて死んだ。<br>
            後世、この症状は<MarkdownWrapper>[ポルフィリン症](https://ja.wikipedia.org/wiki/%E3%83%9D%E3%83%AB%E3%83%95%E3%82%A3%E3%83%AA%E3%83%B3%E7%97%87)</MarkdownWrapper>と呼ばれる。
        </td>
        <td>
            現在のバージョンでは発生不可（「拉致する」を選べない）<br>
            葉家兄妹を受け入れており、留学せず、<Girl0Icon>唐黙鈴</Girl0Icon>と<Girl2Icon>葉雲裳</Girl2Icon>が下山して趙活を探しに来たときに道徳が悪人以下で「拉致する」→「牢獄から脱出する」を選ぶ
        </td>
        <td class="bd-empty">
            -
        </td>
    </tr>
    <tr>
        <td id="生死簿-No.56">
            <details class="bd-toggle"><summary aria-label="展開または折りたたみ"></summary></details>
            <BadendIcon :no="56">生死簿 No.56</BadendIcon>
        </td>
        <td>
            海賊の撒き餌 (被海盜餵魚死)
        </td>
        <td>
            魚に霊があれば、さぞ怒ったことだろう。<br>「海に何でもかんでも捨てるな！」と。
        </td>
        <td>
            現在のバージョンでは発生不可（「拉致する」を選べない）<br>
            葉家兄妹を受け入れておらず、留学せず、<Girl0Icon>唐黙鈴</Girl0Icon>が下山して趙活を探しに来たときに道徳が悪人以下で「拉致する」を選び、決闘に敗北する
        </td>
        <td>
            非常に直球<MarkdownWrapper>~~、あなたはゴミだ~~</MarkdownWrapper>。
        </td>
    </tr>
    <tr>
        <td id="生死簿-No.57">
            <details class="bd-toggle"><summary aria-label="展開または折りたたみ"></summary></details>
            <BadendIcon :no="57">生死簿 No.57</BadendIcon>
        </td>
        <td>
            落雷死 (被雷劈死)
        </td>
        <td>
            勝ったと思っただろう。<br>実のところ、あなたの負けだ。
        </td>
        <td>
            現在のバージョンでは発生不可<br>
            1. 葉家兄妹を受け入れておらず、留学せず、<Girl0Icon>唐黙鈴</Girl0Icon>が下山して趙活を探しに来たときに道徳が悪人以下で「拉致する」を選び、決闘に勝利する（「拉致する」を選べない）<br>
            2. 趙活が崆峒の季試で瑞笙に勝利する（最初のバージョンでのみ発生し、現在は削除済み）
        </td>
        <td>
            雑知識：<MarkdownWrapper>~~人は一生で最大7回雷に打たれる。by **ロイ・クリーブランド・サリバン**~~</MarkdownWrapper>
        </td>
    </tr>
    <tr>
        <td id="生死簿-No.58">
            <details class="bd-toggle"><summary aria-label="展開または折りたたみ"></summary></details>
            <BadendIcon :no="58">生死簿 No.58</BadendIcon>
        </td>
        <td>
            自業自得 (咎由自取)
        </td>
        <td>
            悪役なら悪役の自覚を持つべきだ。<br>
            自分から正派の手中に飛び込むなど、首を差し出すのと変わらない。
        </td>
        <td>
            留学せずに唐門へ戻った後、「唐門を離れる」を選び、ダイスで「他の門派に入門する」が出て、峨嵋派弟子との戦闘に敗北する
        </td>
        <td>
            <b>元ネタ：</b>送頭（人頭送り）：あるゲームで敵キャラに最後の一撃を与えることで大量の金貨が得られることを「人頭」と呼ぶ
        </td>
    </tr>
    <tr>
        <td id="生死簿-No.59">
            <details class="bd-toggle"><summary aria-label="展開または折りたたみ"></summary></details>
            <BadendIcon :no="59">生死簿 No.59</BadendIcon>
        </td>
        <td>
            命は芥のごとし (命如草芥)
        </td>
        <td>
            あなたが失ったのは、たかが命一つ。<br>
            どこかの英雄少年が失ったのは、足の爪だぞ！<br>
            彼の足の爪があなたと無関係だとしても、そんな身勝手に注目を集めてはいけない！
        </td>
        <td>
            留学せずに唐門へ戻った後、「唐門を離れる」を選び、ダイスで「他の門派に入門する」が出て、峨嵋派弟子との戦闘に勝利する
        </td>
        <td class="bd-empty">
            -
        </td>
    </tr>
    <tr>
        <td id="生死簿-No.60">
            <details class="bd-toggle"><summary aria-label="展開または折りたたみ"></summary></details>
            <BadendIcon :no="60">生死簿 No.60</BadendIcon>
        </td>
        <td>
            誤殺 (被誤殺而死)
        </td>
        <td>
            手合わせに危険はつきもの。<br>
            人は熱くなると加減を忘れるもので、うっかり二百発ほど余計に殴ってしまった。<br>
            ご容赦願いたい。
        </td>
        <td>
            <MarkdownWrapper>[崆峒派季期試験](/ja/event/simple/2-05-3-崆峒季試)</MarkdownWrapper>（崆峒季試）の第3戦で狂犬に敗北し、ダイスで大失敗を引く
        </td>
        <td>
            <MarkdownWrapper>~~武術試合にはリスクがある。開始前に説明書をお読みください。~~</MarkdownWrapper>
        </td>
    </tr>
    <tr>
        <td id="生死簿-No.61">
            <details class="bd-toggle"><summary aria-label="展開または折りたたみ"></summary></details>
            <BadendIcon :no="61">生死簿 No.61</BadendIcon>
        </td>
        <td>
            海賊版に生きる道を断たれて (被盜版逼到沒有活路)
        </td>
        <td>
            あなたは懸命に、苦労を重ねて今日まで生きてきた。<br>
            だが偽物はあなたの気持ちなど知ったことではない。<br>
            あなたを殺し、あなたが受け取るはずだった果報を、代わりに味わっている。
        </td>
        <td>
            晁和イベントのいずれかの戦闘で敗北する
        </td>
        <td>
            ここで皆さんに呼びかけます。余裕があれば正版を支援してください。<br>
            お願いです。あなたも新しいシナリオを見たいでしょ？
        </td>
    </tr>
    <tr>
        <td id="生死簿-No.62">
            <details class="bd-toggle"><summary aria-label="展開または折りたたみ"></summary></details>
            <BadendIcon :no="62">生死簿 No.62</BadendIcon>
        </td>
        <td>
            食中毒死 (食物中毒死)
        </td>
        <td>
            <ruby>唐門<rt>とうもん</rt></ruby>弟子にとって、毒を服んでの修行は日常茶飯事。<br>
            並の毒物なら、せいぜい舌が痺れる程度のもの。<br>
            だが、この鍋は並の毒物ではなかった。
        </td>
        <td>
            晁和が唐門にいるときに厨房でランダムに発生する「客をもてなす」イベントで「料理を続ける」を選び、ダイスが大失敗になった後、「殺人料理を食べる」を選ぶ
        </td>
        <td>
            晁和は暗黒料理で趙活を殺した。Exp + 100
        </td>
    </tr>
    <tr>
        <td id="生死簿-No.63">
            <details class="bd-toggle"><summary aria-label="展開または折りたたみ"></summary></details>
            <BadendIcon :no="63">生死簿 No.63</BadendIcon>
        </td>
        <td>
            過労死 (累死)
        </td>
        <td>
            人の力には限りがある。己の余力を量るべきだった。
        </td>
        <td>
            想い人が<Girl0Icon>唐黙鈴</Girl0Icon>の状態で、<Girl0Icon>唐黙鈴</Girl0Icon>の比武招親のとき<Girl0Icon>唐黙鈴</Girl0Icon>を連れて金烏上人と戦って敗北。その後の帰路の回想で<Girl0Icon>唐黙鈴</Girl0Icon>を選んで「悔しい」を選び、続いて師弟が立ちはだかる戦闘で敗北する
        </td>
        <td class="bd-empty">
            -
        </td>
    </tr>
    <tr>
        <td id="生死簿-No.64">
            <details class="bd-toggle"><summary aria-label="展開または折りたたみ"></summary></details>
            <BadendIcon :no="64">生死簿 No.64</BadendIcon>
        </td>
        <td>
            大盗賊捕縛の返り討ち (捉拿江洋大盜被反殺)
        </td>
        <td>
            あなたを殺したことで、大盗賊の懸賞金はさらに跳ね上がった。<br>
            しかし自慢になる話ではない。命がいくつあっても足りない。
        </td>
        <td>
            現在のバージョンでは発生不可（ゲーム内に発生箇所がない）
        </td>
        <td>
            <b>元ネタ：</b>『ワンピース』。ストーリーが進むにつれて賞金が膨らむ。
        </td>
    </tr>
    <tr>
        <td id="生死簿-No.65">
            <details class="bd-toggle"><summary aria-label="展開または折りたたみ"></summary></details>
            <BadendIcon :no="65">生死簿 No.65</BadendIcon>
        </td>
        <td>
            出でて未だ捷たざるに身先ず死す (出身未捷身先死)
        </td>
        <td>
            あなたの判断の誤りで、<ruby>師兄弟<rt>しきょうだい</rt></ruby>もろとも道半ばで全滅した。
        </td>
        <td>
            <MarkdownWrapper>[武林大会へ向かう](/ja/event/simple/3-09-1-前往武林大會)</MarkdownWrapper>の道中にランダムで<MarkdownWrapper>[地獄道が道を塞ぐ](/ja/event/simple/3-09-1-地獄道攔路)</MarkdownWrapper>か<MarkdownWrapper>[餓鬼道が道を塞ぐ](/ja/event/simple/3-09-1-餓鬼道攔路)</MarkdownWrapper>が発生し、🚩「宋悲が武林大会に同行」(<MarkdownWrapper>[官兵との遭遇](/ja/event/simple/3-09-1-遭遇官兵)</MarkdownWrapper>参照)が無いときに現れる選択肢で「全力で迎え撃つ」を選び、混戦で敗北する<br>
        </td>
        <td>
            <b>元ネタ：</b>杜甫『蜀相』より。蜀の征伐は成功せず、軍中で病死した話。<br>
            唐門も蜀中にある。これは偶然か？<br>
            俺はそうは思わない
        </td>
    </tr>
    <tr>
        <td id="生死簿-No.66">
            <details class="bd-toggle"><summary aria-label="展開または折りたたみ"></summary></details>
            <BadendIcon :no="66">生死簿 No.66</BadendIcon>
        </td>
        <td>
            <ruby>道士<rt>どうし</rt></ruby>に妖怪として退治される (被道士當妖怪誤殺)
        </td>
        <td>
            「何処の妖魔か、命を寄越せ！……何、人間だと？ちくしょう、まずいことになった。」
        </td>
        <td>
            1. <MarkdownWrapper>[武林大会へ向かう](/ja/event/simple/3-09-1-前往武林大會)</MarkdownWrapper>の道中後半にランダムで<MarkdownWrapper>[全真教との遭遇](/ja/event/simple/3-09-1-遭遇全真教)</MarkdownWrapper>が発生し、🚩「宋悲が武林大会に同行」(<MarkdownWrapper>[官兵との遭遇](/ja/event/simple/3-09-1-遭遇官兵)</MarkdownWrapper>参照)が無く門派規模<3のときに現れる選択肢で「唐門を舐めるか。ぶん殴ってやる！」を選び、全真派長老との決闘に敗北する<br>
            2. 青城ルートで「上清宮-道士下山」を選ぶと決闘イベントに遭遇することがあり、敗北すれば発生
        </td>
        <td>
            道士の心情をよく示している。劫後の余生。<br>
            劫後はあなた、余生は道士。
        </td>
    </tr>
    <tr>
        <td id="生死簿-No.67">
            <details class="bd-toggle"><summary aria-label="展開または折りたたみ"></summary></details>
            <BadendIcon :no="67">生死簿 No.67</BadendIcon>
        </td>
        <td>
            恨みを呑んで (含恨而死)
        </td>
        <td>
            すべての冤罪が雪がれるわけではない。人の世は、いつも不公平だ。
        </td>
        <td>
            <Girl5Icon>夏侯蘭</Girl5Icon>に師事しており、<Girl0Icon>唐黙鈴</Girl0Icon>の比武招親の「寄ってたかって殴る」団戦で敗北すると<Girl5Icon>夏侯蘭</Girl5Icon>が崆峒へ殴り込みに連れて行く。そこでの金烏上人との戦闘で敗北する
        </td>
        <td class="bd-empty">
            -
        </td>
    </tr>
    <tr>
        <td id="生死簿-No.68">
            <details class="bd-toggle"><summary aria-label="展開または折りたたみ"></summary></details>
            <BadendIcon :no="68">生死簿 No.68</BadendIcon>
        </td>
        <td>
            殴られ死に (被揍死)
        </td>
        <td>
            殴られて死んだ。
        </td>
        <td>
            1. 西武林盟を結成し、<Girl5Icon>夏侯蘭</Girl5Icon>と結縁、武林大会で錦香宮を支援していない（武林大会で<Girl8Icon>龍湘</Girl8Icon>を受け入れると強制的に錦香宮支援になるため、受け入れてはいけない）、丹霞子が唐門に加わっていない（唐惟元を崆峒派への救援要請に派遣して失敗していてはいけない）状態で、唐門囲攻戦で「出撃」を選び、その後の万里鵬程が音波功を使う場面で「門を固く閉ざす」を選ぶ。内力≧20かつ性情≧20だと（そうでなければ<BadendIcon :no="84">生死簿84-「恐怖のあまり」</BadendIcon>が発生）<Girl5Icon>夏侯蘭</Girl5Icon>が出撃し、万里鵬程との戦闘で敗北する<br>
            2. 廃寺ルートで厨房の防衛に敗北した場合も発生
        </td>
        <td>
            活俠傳の防御コマンドは『備揍』（殴られる備え）と呼ばれているが、<br>
            殴られ死にするのは初めて見た。
        </td>
    </tr>
    <tr>
        <td id="生死簿-No.69">
            <details class="bd-toggle"><summary aria-label="展開または折りたたみ"></summary></details>
            <BadendIcon :no="69">生死簿 No.69</BadendIcon>
        </td>
        <td>
            自ら死地へ (自找死路)
        </td>
        <td>
            自業自得だ。だが少なくとも、目の保養はできただろう。
        </td>
        <td>
            温泉を覗く
        </td>
        <td>
            目の保養のくだりをもう少し詳しく話してくれないか？<br>
            すごく知りたいんだけど
        </td>
    </tr>
    <tr>
        <td id="生死簿-No.70">
            <details class="bd-toggle"><summary aria-label="展開または折りたたみ"></summary></details>
            <BadendIcon :no="70">生死簿 No.70</BadendIcon>
        </td>
        <td>
            溺死
        </td>
        <td>
            あなたは、ふやけてしわしわになった。
        </td>
        <td>
            温泉イベントで発生
        </td>
        <td class="bd-empty">
            -
        </td>
    </tr>
    <tr>
        <td id="生死簿-No.71">
            <details class="bd-toggle"><summary aria-label="展開または折りたたみ"></summary></details>
            <BadendIcon :no="71">生死簿 No.71</BadendIcon>
        </td>
        <td>
            見殺し (眼睛睜睜看你死)
        </td>
        <td>
            <Girl5Icon>夏侯蘭</Girl5Icon>は、愚かな自殺行為に走るあなたを冷ややかに見ていた。<br>
            こんな馬鹿で恥さらしな弟子を教えた覚えはない、と。
        </td>
        <td>
            <Girl5Icon>夏侯蘭</Girl5Icon>ルートで雪山へ向かう途中に盗賊と遭遇し、戦闘に敗北する
        </td>
        <td>
            <Girl5Icon>師匠</Girl5Icon>は最高、お前は最低。
        </td>
    </tr>
    <tr>
        <td id="生死簿-No.72">
            <details class="bd-toggle"><summary aria-label="展開または折りたたみ"></summary></details>
            <BadendIcon :no="72">生死簿 No.72</BadendIcon>
        </td>
        <td>
            猪突死 (被豬拱死)
        </td>
        <td>
            山猪に突かれて、あなたは絶命した。
        </td>
        <td>
            1. <Girl5Icon>夏侯蘭</Girl5Icon>ルートで雪山派にて食料を探すときにダイスで猪を引き、猪との戦闘に敗北する<br>
            2. 廃寺ルートの<MarkdownWrapper>[「唐門への報告」](/ja/event/simple/2-08-2-唐門報信)</MarkdownWrapper>イベント中、猪に遭遇して敗北する<br>
            3. 青城留学中、常風観の散歩で猪に遭遇し、対決に敗北する<br>
            4. 青城留学の終盤、<MarkdownWrapper>[青城からの脱出](/ja/event/simple/2-11-3-逃離青城)</MarkdownWrapper>でダイスが「森の怒り」の待ち伏せになり、対決に敗北する<br>
        </td>
        <td class="bd-empty">
            -
        </td>
    </tr>
    <tr>
        <td id="生死簿-No.73">
            <details class="bd-toggle"><summary aria-label="展開または折りたたみ"></summary></details>
            <BadendIcon :no="73">生死簿 No.73</BadendIcon>
        </td>
        <td>
            前菜の死 (小菜之死)
        </td>
        <td>
            あなたは所詮ひと皿の前菜、しかも盛り付けの悪い。
        </td>
        <td>
            1. <Girl5Icon>夏侯蘭</Girl5Icon>ルートで「自ら第三香と戦う」を選んで敗北する（想い人が<Girl5Icon>夏侯蘭</Girl5Icon>であることが必要）<br>
            2. 廃寺ルートの<MarkdownWrapper>[「唐門への報告」](/ja/event/simple/2-08-2-唐門報信)</MarkdownWrapper>イベント中、山賊に遭遇して敗北する<br>
        </td>
        <td>
            不可解
        </td>
    </tr>
    <tr>
        <td id="生死簿-No.74">
            <details class="bd-toggle"><summary aria-label="展開または折りたたみ"></summary></details>
            <BadendIcon :no="74">生死簿 No.74</BadendIcon>
        </td>
        <td>
            花との合葬 (與花合葬)
        </td>
        <td>
            <Girl5Icon><ruby>夏侯蘭<rt>かこうらん</rt></ruby></Girl5Icon>はあなたの亡骸を抱き、小さく子守唄を口ずさんだ。<br>
            あなたを墓穴に横たえると、自らも飛び込み、<ruby>雪山<rt>せつざん</rt></ruby>の先人たちと共に眠った。
        </td>
        <td>
            <Girl5Icon>夏侯蘭</Girl5Icon>の内力注入への抵抗に成功した後、<Girl5Icon>夏侯蘭</Girl5Icon>との戦闘に敗北する
        </td>
        <td>
            悲しい愛の物語。<MarkdownWrapper>~~師匠、私はあなたを愛しています~~</MarkdownWrapper>
        </td>
    </tr>
    <tr>
        <td id="生死簿-No.75">
            <details class="bd-toggle"><summary aria-label="展開または折りたたみ"></summary></details>
            <BadendIcon :no="75">生死簿 No.75</BadendIcon>
        </td>
        <td>
            そのへんで死ぬ (隨便死)
        </td>
        <td>
            <Girl5Icon><ruby>夏侯蘭<rt>かこうらん</rt></ruby></Girl5Icon>が敵を残らず斬り伏せ、振り返ると、あなたは地に伏して事切れていた。
        </td>
        <td>
            現在のバージョンでは発生不可（ゲーム内に発生箇所がない）
        </td>
        <td class="bd-empty">
            -
        </td>
    </tr>
    <tr>
        <td id="生死簿-No.76">
            <details class="bd-toggle"><summary aria-label="展開または折りたたみ"></summary></details>
            <BadendIcon :no="76">生死簿 No.76</BadendIcon>
        </td>
        <td>
            死に急ぎ (找死)
        </td>
        <td>
            お探しの死が、見つかった。
        </td>
        <td>
            1. 武林大会前に錦香宮へ滞在中、温夫人に2回目に呼び出されたとき、2回目の選択肢で「戯言だ」を選び（品性<40、性情>60が必要）、その後「居座って動かない」を選んで温夫人と決闘する。勝敗にかかわらずシナリオ上の死<br>
            2. 廃寺ルートの唐門夜襲で「弟子房を守る」を繰り返し選ぶ
        </td>
        <td>
            おめでとう、見つけたね。
        </td>
    </tr>
    <tr>
        <td id="生死簿-No.77">
            <details class="bd-toggle"><summary aria-label="展開または折りたたみ"></summary></details>
            <BadendIcon :no="77">生死簿 No.77</BadendIcon>
        </td>
        <td>
            目障り死 (看不順眼被殺)
        </td>
        <td>
            深い恨みも何もない。ただあなたの顔が目障りで、生かしておく気になれなかっただけだ。
        </td>
        <td class="bd-empty">
            -
        </td>
        <td>
            これはRPGでモンスターの最後。<br>
            特に皮肉だ。
        </td>
    </tr>
    <tr>
        <td id="生死簿-No.78">
            <details class="bd-toggle"><summary aria-label="展開または折りたたみ"></summary></details>
            <BadendIcon :no="78">生死簿 No.78</BadendIcon>
        </td>
        <td>
            無鉄砲の死 (莽撞而死)
        </td>
        <td>
            あなたは<ruby>上官隼<rt>じょうかんじゅん</rt></ruby>の刀に倒れ、<br>
            あなたに付き従った<ruby>師弟<rt>してい</rt></ruby>妹たちも、一人として<ruby>風雨山<rt>ふううざん</rt></ruby>から生きて帰ることはなかった。
        </td>
        <td>
            第三年十月中旬の武林大会で、上官螢好感≧30かつ想い人が<Girl4Icon>上官螢</Girl4Icon>で<Girl7Icon>魏菊</Girl7Icon>以外の誰とも結縁していないと上官隼に挑戦する選択肢が開く。「それでも行く」を選んで上官隼との対決に敗北し、宋悲好感<20・道徳<40・門派規模<3を満たしていると上官隼に殺される
        </td>
        <td>
            出撃隊全滅。本当に酷い。
        </td>
    </tr>
    <tr>
        <td id="生死簿-No.79">
            <details class="bd-toggle"><summary aria-label="展開または折りたたみ"></summary></details>
            <BadendIcon :no="79">生死簿 No.79</BadendIcon>
        </td>
        <td>
            天地、音無し (天地無聲)
        </td>
        <td>
            弱き正義は、何の音も立てられない。<br>
            あなたの訴えは喧噪に呑まれ、塵の下深くに埋もれた。
        </td>
        <td>
            武林大会で錦香宮を支持する(<MarkdownWrapper>[唐門の決断](/ja/event/simple/3-10-2-唐門抉擇)</MarkdownWrapper>)と、団戦の勝敗にかかわらず、その後の決闘で上官隼か南宮深に敗北する<br>
            <br>
            武林大会で錦香宮を支持する条件（いずれか）：<br>
            1. <Girl8Icon>龍湘</Girl8Icon>好感≧30で、「周囲の冷たい視線を気にせず龍湘を受け入れる」を選ぶ<br>
            2. 条件1に当てはまらない場合は🚩錦香宮を支持できる状態が必要（条件は<MarkdownWrapper>[唐門の決断](/ja/event/simple/3-10-2-唐門抉擇#條件判定)</MarkdownWrapper>を参照）。そのうえで「錦香宮を支持する」を選ぶ<br>
        </td>
        <td>
            <b>元ネタ：</b>「天地無聲」は霹靂布袋戯『末世録』のオープニング曲。<br>
            <Girl0Icon>唐黙鈴</Girl0Icon>の象徴的武功は「天地無音勢」。
        </td>
    </tr>
    <tr>
        <td id="生死簿-No.80">
            <details class="bd-toggle"><summary aria-label="展開または折りたたみ"></summary></details>
            <BadendIcon :no="80">生死簿 No.80</BadendIcon>
        </td>
        <td>
            借刀殺人 (被人借刀殺死)
        </td>
        <td>
            あなたは<ruby>南宮浅<rt>なんきゅうせん</rt></ruby>の手にかかり、<br>
            <ruby>南宮浅<rt>なんきゅうせん</rt></ruby>は<ruby>唐門<rt>とうもん</rt></ruby>の手にかかり、<br>
            <ruby>唐門<rt>とうもん</rt></ruby>は<ruby>南宮<rt>なんきゅう</rt></ruby>世家の手に滅ぶ。<br>怨みの連鎖は、いつ果てるのか。
        </td>
        <td>
            南宮浅好感≧40で、武林大会の<MarkdownWrapper>[南宮家への哀悼](/ja/event/simple/3-10-2-戰後閒聊#致哀南宮)</MarkdownWrapper>の際に<MarkdownWrapper>[南宮浅を追う](/ja/event/simple/3-10-2-追南宮淺)</MarkdownWrapper>を選び、南宮浅との対決に敗北する
        </td>
        <td>
            これが…一物が一物を制すってやつか？
        </td>
    </tr>
    <tr>
        <td id="生死簿-No.81">
            <details class="bd-toggle"><summary aria-label="展開または折りたたみ"></summary></details>
            <BadendIcon :no="81">生死簿 No.81</BadendIcon>
        </td>
        <td>
            腹いせの返り討ち (洩憤不成反被殺)
        </td>
        <td>
            世の中は理不尽で満ちている。身の程知らずの末路とは、こういうものだ。
        </td>
        <td>
            武林大会の大戦後、<MarkdownWrapper>[南宮家への哀悼](/ja/event/simple/3-10-2-戰後閒聊#致哀南宮)</MarkdownWrapper>の際、南宮浅好感≧40で
            👉<MarkdownWrapper>[「南宮浅を追う」](/ja/event/simple/3-10-2-追南宮淺)</MarkdownWrapper>を選び、追いついた後の南宮浅との対決に勝利する。その後、性情≧60または処世≧60で解放される👉「追いつけなくてもぶん殴ってやる」を選んで、袁無憲との対戦に敗北する
        </td>
        <td class="bd-empty">
            -
        </td>
    </tr>
    <tr>
        <td id="生死簿-No.82">
            <details class="bd-toggle"><summary aria-label="展開または折りたたみ"></summary></details>
            <BadendIcon :no="82">生死簿 No.82</BadendIcon>
        </td>
        <td>
            かの<ruby>暗黒大法師<rt>エクゾディア</rt></ruby>のごとく (跟黑暗大法師一樣)
        </td>
        <td>
            後ろ暗い行いゆえに、暗黒と呼ぶ。<br>
            法術のごとく時間と人心を弄んだゆえに、大法師と呼ぶ。<br>
            裏切った人の数だけ、あなたは分かたれた。
        </td>
        <td>
            <li>
                まず以下のいずれかに該当する:<br>
                1. 夏侯蘭と結縁し、かつ「龍湘・上官螢・唐黙鈴」のいずれかとも結縁しており、かつ葉雲裳とは結縁していない。<br>
                2. 龍湘と結縁し、かつ「上官螢・唐黙鈴・葉雲裳」のうち2人以上とも結縁している。<br>
            </li>
            <li>
                滅門ルートまたは西武林ルートで、第四年の大戦の旬に行動回数＞2のとき、任意の施設を選ぶと<br>
                <MarkdownWrapper>[修羅場](/ja/event/simple/4-01-2-修羅場)</MarkdownWrapper>イベントが発生し、対決で敗北する。
            </li>
        </td>
        <td>
            <b>元ネタ：</b>『遊戯王』の象徴的モンスター「封印されしエクゾディア」。<br>
            封印されしエクゾディアは5パーツを集めると<br>
            （頭、右手、右足、左手、左足）<br>
            ゲーム勝利を宣言できる。<br>
            実は五馬分屍（5頭の馬に引き裂かれる）でもあり、<br>
            5等分の趙活でもある。<br>
            （ちなみに各部位が同じ大きさかどうかは聞かないでね）
        </td>
    </tr>
    <tr>
        <td id="生死簿-No.83">
            <details class="bd-toggle"><summary aria-label="展開または折りたたみ"></summary></details>
            <BadendIcon :no="83">生死簿 No.83</BadendIcon>
        </td>
        <td>
            愛に殉ず (殉情)
        </td>
        <td>
            あなたは足早に<Girl3Icon>小梅</Girl3Icon>に追いついた。<Girl3Icon>小梅</Girl3Icon>は呆れ半分、笑い半分、今度はそんなに慌てないでほしいと願った。
        </td>
        <td>
            西武林盟会戦の前、<Girl3Icon>小梅</Girl3Icon>が変装した大師兄を見抜けず、続く決闘で5ターン以内に1回の行動で勝利する
        </td>
        <td>
            残りHP＜99%になると決闘がそのまま終了するため、一撃で勝負を決めるしかない
        </td>
    </tr>
    <tr>
        <td id="生死簿-No.84">
            <details class="bd-toggle"><summary aria-label="展開または折りたたみ"></summary></details>
            <BadendIcon :no="84">生死簿 No.84</BadendIcon>
        </td>
        <td>
            恐怖のあまり (被嚇死)
        </td>
        <td>
            怖すぎた。
        </td>
        <td>
            西武林盟を結成し、武林大会で錦香宮を支援しておらず（武林大会で<Girl8Icon>龍湘</Girl8Icon>を受け入れると錦香宮支援しか選べなくなるため、受け入れてはいけない）、丹霞子が唐門に加わっていない（唐惟元を崆峒派への救援要請に派遣して失敗していてはいけない）状態で、唐門囲攻戦で「戦役：唐門出撃」を選び、その後の万里鵬程が音波功を使う場面で「門を固く閉ざす」を選ぶ。内功<20または性情<20だとそのまま恐怖で死ぬ
        </td>
        <td>
            同意だ
        </td>
    </tr>
    <tr>
        <td id="生死簿-No.85">
            <details class="bd-toggle"><summary aria-label="展開または折りたたみ"></summary></details>
            <BadendIcon :no="85">生死簿 No.85</BadendIcon>
        </td>
        <td>
            毒蛇の牙 (被蛇咬死)
        </td>
        <td>
            <ruby>唐門<rt>とうもん</rt></ruby>弟子でありながら毒蛇に噛まれて死ぬとは、<br>
            同情されるどころか、笑いを誘うばかりである。
        </td>
        <td>
            下山して<Girl8Icon>龍湘</Girl8Icon>に出会い、金を盗まれたことに気づいた<Girl8Icon>龍湘</Girl8Icon>のために金を取り返そうとして乞食との戦闘に敗北する（戦闘中、乞食は蛇を呼んで加勢させる）
        </td>
        <td class="bd-empty">
            -
        </td>
    </tr>
    <tr>
        <td id="生死簿-No.86">
            <details class="bd-toggle"><summary aria-label="展開または折りたたみ"></summary></details>
            <BadendIcon :no="86">生死簿 No.86</BadendIcon>
        </td>
        <td>
            肉まんを喉に詰めて (被肉包噎死)
        </td>
        <td>
            多勢に無勢、勝ち目はないと見るや、あなたは肉まんをいくつか口に詰め込んで逃げ出した。<br>
            天網恢々疎にして漏らさず、あなたは肉まんに詰まって窒息した。<br>
            通りすがりの犬が、口から肉まんを掘り出して食べた。
        </td>
        <td>
            下山して<Girl8Icon>龍湘</Girl8Icon>が肉まんを買うイベントが発生したとき「店を壊す」を選び（道徳が悪人以下、性情が勇敢以上が必要）、その後の戦闘に敗北する
        </td>
        <td>
            良い子はよくかんで食べようね！
        </td>
    </tr>
    <tr>
        <td id="生死簿-No.87">
            <details class="bd-toggle"><summary aria-label="展開または折りたたみ"></summary></details>
            <BadendIcon :no="87">生死簿 No.87</BadendIcon>
        </td>
        <td>
            共食い失敗 (黑吃黑失敗)
        </td>
        <td>
            真の役立たずは、追い剥ぎ一つ満足にこなせない。<br>
            そう、あなたのことだ。
        </td>
        <td>
            許大鯨が魚を押し売りするイベントで、和尚を殴り倒した後に逃げ、許大鯨に武功秘笈をゆすって敗北する
        </td>
        <td>
            <MarkdownWrapper>~~ごめん、俺無能~~</MarkdownWrapper>
        </td>
    </tr>
    <tr>
        <td id="生死簿-No.88">
            <details class="bd-toggle"><summary aria-label="展開または折りたたみ"></summary></details>
            <BadendIcon :no="88">生死簿 No.88</BadendIcon>
        </td>
        <td>
            大道芸人の毒蛇 (被賣藝人的毒蛇咬死)
        </td>
        <td>
            蛇はあなたを見て、心底怯えた。身を守るために噛んだだけなのだ。
        </td>
        <td>
            唐門から街へ出かけたときに発生するイベント。李富貴が蛇踊りの見物をしていると蛇が逃げ出して人に咬みつく。蛇との戦闘に敗北する
        </td>
        <td>
            <BadendIcon :no="85">生死簿 No.85</BadendIcon>と似たようなもんじゃね？
        </td>
    </tr>
    <tr>
        <td id="生死簿-No.89">
            <details class="bd-toggle"><summary aria-label="展開または折りたたみ"></summary></details>
            <BadendIcon :no="89">生死簿 No.89</BadendIcon>
        </td>
        <td>
            私怨の刃 (公報私仇殺)
        </td>
        <td>
            <Girl4Icon><ruby>南宮深<rt>なんきゅうしん</rt></ruby>様が要らぬと捨てた人</Girl4Icon>でも、お前ごときが手を出していいはずがない！死ね！
        </td>
        <td>
            現在のバージョンでは発生不可（<Girl4Icon>上官螢</Girl4Icon>ルートが未開放）
        </td>
        <td class="bd-empty">
            -
        </td>
    </tr>
    <tr>
        <td id="生死簿-No.90">
            <details class="bd-toggle"><summary aria-label="展開または折りたたみ"></summary></details>
            <BadendIcon :no="90">生死簿 No.90</BadendIcon>
        </td>
        <td>
            浮気の代償 (偷吃被老丈人砍死)
        </td>
        <td>
            あなたに大した値打ちなどない。舅にしてみれば、我慢する理由もない。<br>
            細切れにして犬に食わせ、娘にはもっと良い男を探せばいいだけだ。
        </td>
        <td>
            現在のバージョンでは発生不可（<Girl4Icon>上官螢</Girl4Icon>ルートが未開放）
        </td>
        <td class="bd-empty">
            -
        </td>
    </tr>
    <tr>
        <td id="生死簿-No.91">
            <details class="bd-toggle"><summary aria-label="展開または折りたたみ"></summary></details>
            <BadendIcon :no="91">生死簿 No.91</BadendIcon>
        </td>
        <td>
            六親をも認めぬデブ (六親不認的胖子)
        </td>
        <td>
            誰にでも逆鱗はある。<ruby>四師兄<rt>よんしけい</rt></ruby>の逆鱗は、<ruby>銅銭<rt>どうせん</rt></ruby>の形をしていた。
        </td>
        <td>
            以下の流れを参照:<br>
            <li>唐惟元好感≥40かつ銀両≥100で、男弟子室で<MarkdownWrapper>[四師兄との雑談](/ja/event/simple/0-0-0-四師兄閒聊)</MarkdownWrapper>を行い、「四師兄に挑戦」を選んで対決に勝利する</li>
            <li>唐惟元好感≥50で、再び男弟子室で四師兄と雑談し、「四師兄の実力」を選ぶ</li>
            <li>銀両≥1000で、再び四師兄と雑談して「全力の四師兄に挑戦」を選び、対決で敗北する</li>
        </td>
        <td class="bd-empty">
            -
        </td>
    </tr>
    <tr>
        <td id="生死簿-No.92">
            <details class="bd-toggle"><summary aria-label="展開または折りたたみ"></summary></details>
            <BadendIcon :no="92">生死簿 No.92</BadendIcon>
        </td>
        <td>
            狸寝入りが永眠に (假死變真死)
        </td>
        <td>
            死んだふりの危険性については、<ruby>江湖<rt>こうこ</rt></ruby><ruby>鬼蜮<rt>きよく</rt></ruby><ruby>録<rt>ろく</rt></ruby>を参照されたし。
        </td>
        <td>
            <MarkdownWrapper>[廃寺の密謀](/ja/event/simple/2-08-2-破廟密謀)</MarkdownWrapper>イベント中、地面に倒れて死んだふりをして刺殺される。<br>
        </td>
        <td>
            <MarkdownWrapper>~~投資は利益も損失もある。申し込み前に説明書を詳しく読んでください。~~</MarkdownWrapper>
        </td>
    </tr>
    <tr>
        <td id="生死簿-No.93">
            <details class="bd-toggle"><summary aria-label="展開または折りたたみ"></summary></details>
            <BadendIcon :no="93">生死簿 No.93</BadendIcon>
        </td>
        <td>
            名将の足下の枯骨 (功成名將的腳下枯骨)
        </td>
        <td>
            あなたを殺し、<ruby>江湖<rt>こうこ</rt></ruby>の若き侠客の経験値が上がった。<br>
            彼はこれからも、あなたのような雑魚を大勢殺し、金銭と道具を手に入れていくのだろう。
        </td>
        <td>
            <MarkdownWrapper>[廃寺の密謀](/ja/event/simple/2-08-2-破廟密謀)</MarkdownWrapper>イベント中、逃げることを選択して敗北。<br>
        </td>
        <td class="bd-empty">
            -
        </td>
    </tr>
    <tr>
        <td id="生死簿-No.94">
            <details class="bd-toggle"><summary aria-label="展開または折りたたみ"></summary></details>
            <BadendIcon :no="94">生死簿 No.94</BadendIcon>
        </td>
        <td>
            驚いた<ruby>師姉妹<rt>ししまい</rt></ruby>の手違い (被驚恐的師姊妹失手打死)
        </td>
        <td>
            真夜中に声もかけず顔から現れて、誰を驚かせるつもりだったのか。<br>
            自業自得である！
        </td>
        <td>
            廃寺ルートで女弟子室に直接乱入し、敗北する
        </td>
        <td class="bd-empty">
            -
        </td>
    </tr>
    <tr>
        <td id="生死簿-No.95">
            <details class="bd-toggle"><summary aria-label="展開または折りたたみ"></summary></details>
            <BadendIcon :no="95">生死簿 No.95</BadendIcon>
        </td>
        <td>
            快剣、喉を封ず (快劍封喉)
        </td>
        <td>
            葉家の兄妹は肩の荷を下ろした。せめて良い家に生まれ変わってほしい。<br>
            そして畜生のあなたは、当然のごとく<ruby>畜生道<rt>ちくしょうどう</rt></ruby>へ堕ちるのだ。
        </td>
        <td>
            青城ルートの<MarkdownWrapper>[青城での目覚め](/ja/event/simple/2-08-3-青城醒轉)</MarkdownWrapper>イベントで道徳が極悪のとき、申屠龍が脈を取る場面で決闘して勝利する
        </td>
        <td class="bd-empty">
            -
        </td>
    </tr>
    <tr>
        <td id="生死簿-No.96">
            <details class="bd-toggle"><summary aria-label="展開または折りたたみ"></summary></details>
            <BadendIcon :no="96">生死簿 No.96</BadendIcon>
        </td>
        <td>
            降魔返し (降魔不成反被降)
        </td>
        <td>
            歴史は勝者が書く。勝った者の言い分だけが罷り通る。<br>
            あなたが負けたのは、正義が必ず勝つからだ！<br>
            死ね、<ruby>邪魔外道<rt>じゃまげどう</rt></ruby>め！
        </td>
        <td>
            青城留学ルートで、<MarkdownWrapper>[青城の段階試験](/ja/event/simple/2-11-3-青城段考)</MarkdownWrapper>の下山時に地獄道の鬼卒と遭遇し、👉「青城には恩がある、助けなければ」を選んで決闘に敗北。
        </td>
        <td class="bd-empty">
            -
        </td>
    </tr>
    <tr>
        <td id="生死簿-No.97">
            <details class="bd-toggle"><summary aria-label="展開または折りたたみ"></summary></details>
            <BadendIcon :no="97">生死簿 No.97</BadendIcon>
        </td>
        <td>
            一家団欒の膳 (全家餐)
        </td>
        <td>
            狼があなたを咥えて持ち帰り、家族で食べた。<br>
            一家全員、毒に中って死んだ。
        </td>
        <td>
            青城留学の終盤、<MarkdownWrapper>[青城からの脱出](/ja/event/simple/2-11-3-逃離青城)</MarkdownWrapper>の道中、夜番で野狼に遭遇して敗北。
        </td>
        <td class="bd-empty">
            -
        </td>
    </tr>
    <tr>
        <td id="生死簿-No.98">
            <details class="bd-toggle"><summary aria-label="展開または折りたたみ"></summary></details>
            <BadendIcon :no="98">生死簿 No.98</BadendIcon>
        </td>
        <td>
            敗者は寇 (敗寇之死)
        </td>
        <td>
            勝った者だけが大侠と呼ばれる。死んだ者は、ただの骸である。
        </td>
        <td>
            青城留学ルートの終盤、<MarkdownWrapper>[青城からの脱出](/ja/event/simple/2-11-3-逃離青城)</MarkdownWrapper>の道中で同門に寝返りを説かれ、開戦後に敗北。
        </td>
        <td class="bd-empty">
            -
        </td>
    </tr>
    <tr>
        <td id="生死簿-No.99">
            <details class="bd-toggle"><summary aria-label="展開または折りたたみ"></summary></details>
            <BadendIcon :no="99">生死簿 No.99</BadendIcon>
        </td>
        <td>
            前を見ずに歩いて (走路不看路而死)
        </td>
        <td>
            後ろ向きに歩いてはいけない。尻に目でも開いていれば、話は別だが。
        </td>
        <td>
            <MarkdownWrapper>[南宮己の拷問](/ja/event/simple/2-09-1-拷問南宮己)</MarkdownWrapper>イベントで、南宮己の命乞いを取り次いだ後に【🎲＜20 貴様も怪しいな】が出る。<br>
            • 要件: 品性＞40、かつ性情＜80、かつ道徳≥40、かつ唐錚好感＜20（運命収束の力なし）または＜70（運命収束の力あり）。<br>
        </td>
        <td class="bd-empty">
            -
        </td>
    </tr>
    <tr>
        <td id="生死簿-No.100">
            <details class="bd-toggle"><summary aria-label="展開または折りたたみ"></summary></details>
            <BadendIcon :no="100">生死簿 No.100</BadendIcon>
        </td>
        <td>
            手癖の悪さが命取り (手賤而死)
        </td>
        <td>
            人の引き出しを勝手に開けるなと、誰にも教わらなかったのか？
        </td>
        <td>
            <MarkdownWrapper>[南宮己の拷問](/ja/event/simple/2-09-1-拷問南宮己)</MarkdownWrapper>イベントで、薬棚を開ける際に手違いで他の棚を開ける。
        </td>
        <td class="bd-empty">
            -
        </td>
    </tr>
    <tr>
        <td id="生死簿-No.101">
            <details class="bd-toggle"><summary aria-label="展開または折りたたみ"></summary></details>
            <BadendIcon :no="101">生死簿 No.101</BadendIcon>
        </td>
        <td>
            跳ね返りで死ぬ (被反震而死)
        </td>
        <td>
            相手は手も出していないのに、あなたはもう倒れていた。
        </td>
        <td>
            <MarkdownWrapper>[南宮己の拷問](/ja/event/simple/2-09-1-拷問南宮己)</MarkdownWrapper>イベントで、拷問方法に「肉体的拷問」を選び決闘に敗北する。
        </td>
        <td>
            <b>元ネタ：</b>「俺は力を入れてない。なのにお前は倒れた。」『西遊記後伝』
        </td>
    </tr>
    <tr>
        <td id="生死簿-No.102">
            <details class="bd-toggle"><summary aria-label="展開または折りたたみ"></summary></details>
            <BadendIcon :no="102">生死簿 No.102</BadendIcon>
        </td>
        <td>
            狼の夜食 (狼的宵夜)
        </td>
        <td>
            狼は、あなたの味に高い評価をつけた。
        </td>
        <td>
            廃寺ルートを経ていること。十二月上旬の<MarkdownWrapper>[葉雲舟の帰還](/ja/event/simple/2-12-1-葉雲舟歸來)</MarkdownWrapper>で葉雲舟と「お菓子の残り」をめぐって一戦し敗北。目覚めたら煉丹房にいて、唐錚の好感度＜30だと外に放り出されて狼に食わせられる。敗北時に獲得。
        </td>
        <td class="bd-empty">
            -
        </td>
    </tr>
    <tr>
        <td id="生死簿-No.103">
            <details class="bd-toggle"><summary aria-label="展開または折りたたみ"></summary></details>
            <BadendIcon :no="103">生死簿 No.103</BadendIcon>
        </td>
        <td>
            花を護る亡骸 (護花死者)
        </td>
        <td>
            生前は何の役にも立たなかったが、<br>
            せめて骸が朽ちたあとは、春の土となって花を護るだろう。
        </td>
        <td>
            <MarkdownWrapper>[「雲裳と結ばれる」](/ja/event/simple/3-05-1-雲裳結緣)</MarkdownWrapper>の子イベント<MarkdownWrapper>[「山道の戦い」](/ja/event/simple/3-05-1-山道之戰)</MarkdownWrapper>で、まず段智秀に勝利する。続いて鉄冠道人と戦う際、4回合未満で敗北する。<br>
        </td>
        <td>
            <b>元ネタ：</b>護花使者
        </td>
    </tr>
    <tr>
        <td id="生死簿-No.104">
            <details class="bd-toggle"><summary aria-label="展開または折りたたみ"></summary></details>
            <BadendIcon :no="104">生死簿 No.104</BadendIcon>
        </td>
        <td>
            毒を吸って (吸毒死)
        </td>
        <td>
            劇毒と知っていて、なお吸うとは。一体どういう了見なのか？
        </td>
        <td>
            <MarkdownWrapper>[「雲裳と結ばれる」](/ja/event/simple/3-05-1-雲裳結緣)</MarkdownWrapper>の子イベント<MarkdownWrapper>[「谷底での生活」](/ja/event/simple/3-05-1-谷底生活)</MarkdownWrapper>で、三日目に採取した薬草が【🎲≥66 劇毒の薬草】、かつ道徳＜40の状態で、👉「ああ、口で吸い出さないとな（嘘）」を選択する。<br>
        </td>
        <td class="bd-empty">
            -
        </td>
    </tr>
    <tr>
        <td id="生死簿-No.105">
            <details class="bd-toggle"><summary aria-label="展開または折りたたみ"></summary></details>
            <BadendIcon :no="105">生死簿 No.105</BadendIcon>
        </td>
        <td>
            伝説のその下に (傳說之下)
        </td>
        <td>
            <ruby>千面人魔<rt>せんめんじんま</rt></ruby>の伝説に、また一筆が加わった。
        </td>
        <td>
            <MarkdownWrapper>[葉雲裳結縁攻略](/ja/event/pursuit/girl2)</MarkdownWrapper>で結縁して西武林ルートに入り、<MarkdownWrapper>[東西武林盟会戦](/ja/event/detailed_description/4-02-2-東西武林盟會戰)</MarkdownWrapper>で「決闘：三師兄を護衛する」を選択。前 2 戦に勝った後、無相祖師との 1 戦目で 8 ラウンドに達する前に敗北するか、2 戦目で敗北する。
        </td>
        <td>
            <b>元ネタ：</b>同名ゲーム『undertale』
        </td>
    </tr>
    <tr>
        <td id="生死簿-No.106">
            <details class="bd-toggle"><summary aria-label="展開または折りたたみ"></summary></details>
            <BadendIcon :no="106">生死簿 No.106</BadendIcon>
        </td>
        <td>
            笑って逝く (含笑而終)
        </td>
        <td>
            せっかく親切に牢破りに来てくれたのに、恩を仇で返すとは？<br>
            かくして望みどおり、その場で命を落とした。<br>
        </td>
        <td>
            <li>
            🚩<MarkdownWrapper>[留学について](/ja/event/simple/2-02-1-留學討論)</MarkdownWrapper>で崆峒派に留学し、
            🚩<MarkdownWrapper>[崆峒派への留学](/ja/event/simple/2-03-1-崆峒留學)</MarkdownWrapper>で飛天門に入門。
          </li>
          <li>
            <MarkdownWrapper>[飛天門のいじめ](/ja/event/simple/2-03-3-飛天門霸凌)</MarkdownWrapper>で、
            🚩「いじめからの逃走結果」= <MarkdownWrapper>[夏侯蘭に捕まる](/ja/event/simple/2-03-3-飛天門霸凌#崆峒圍殺)</MarkdownWrapper>
             または <MarkdownWrapper>[乱戦に巻き込まれる](/ja/event/simple/2-03-3-飛天門霸凌#逃入無色市集)</MarkdownWrapper>。
          </li>
          <li>
            その後の<MarkdownWrapper>[鎮魂獄での拘留](/ja/event/simple/2-03-3-鎮魂獄羈押)</MarkdownWrapper>で、
            <MarkdownWrapper>[小梅の着替え](/ja/event/simple/2-03-3-鎮魂獄羈押#小梅更衣)</MarkdownWrapper>まで進んだとき、
            道徳＜40、かつ性情≥60で、<br>
            👉「おとなしく俺にも見せろ！」を選び、ダイスで【🎲≥50 少し見えた】が出る。
          </li>
        </td>
        <td class="bd-empty">
            -
        </td>
    </tr>
    <tr>
        <td id="生死簿-No.107">
            <details class="bd-toggle"><summary aria-label="展開または折りたたみ"></summary></details>
            <BadendIcon :no="107">生死簿 No.107</BadendIcon>
        </td>
        <td>
            鳥に殺される (被鳥殺死)
        </td>
        <td>
            あなたは有史以来最初の、そして唯一の犠牲者だ。
        </td>
        <td>
            <li>
                🚩<MarkdownWrapper>[留学について](/ja/event/simple/2-02-1-留學討論)</MarkdownWrapper>で崆峒派に留学し、
                🚩<MarkdownWrapper>[崆峒派への留学](/ja/event/simple/2-03-1-崆峒留學)</MarkdownWrapper>で飛天門に入門。
            </li>
            <li>
                <MarkdownWrapper>[鶴崖イベント集](/ja/event/simple/2-03-3-鶴崖事件集#解放条件)</MarkdownWrapper>の🚩「鶴崖を開放」後、
                「鶴崖」コマンドを選び、他のサブイベントが発生しない。
            </li>
            <li>
                <MarkdownWrapper>[火閃電に教えを請う](/ja/event/simple/2-03-3-向火閃電討教)</MarkdownWrapper>が発生したあと、決闘に敗北する。
            </li>
        </td>
        <td class="bd-empty">
            -
        </td>
    </tr>
    <tr>
        <td id="生死簿-No.108">
            <details class="bd-toggle"><summary aria-label="展開または折りたたみ"></summary></details>
            <BadendIcon :no="108">生死簿 No.108</BadendIcon>
        </td>
        <td>
            恋敵と相討ち (跟情敵同歸於盡)
        </td>
        <td>
            お前たち二人とも楽にはさせない。黄泉に下ってまた殴り合え。<br>
            そして彼女は別の男に嫁ぐ。<br>
        </td>
        <td>
            <li>
            🚩<MarkdownWrapper>[留学について](/ja/event/simple/2-02-1-留學討論)</MarkdownWrapper>で崆峒派に留学。
          </li>
          <li>
            <Girl3Icon>虞小梅</Girl3Icon>から<MarkdownWrapper>[郁竹の帰郷準備](/ja/event/simple/2-04-1-郁竹返家準備#發現郁竹)</MarkdownWrapper>を発動し、<br>
            イベント中に👉「追いかけてみる」を選び、余公子との戦いに敗北する。
          </li>
        </td>
        <td class="bd-empty">
            -
        </td>
    </tr>
    <tr>
        <td id="生死簿-No.109">
            <details class="bd-toggle"><summary aria-label="展開または折りたたみ"></summary></details>
            <BadendIcon :no="109">生死簿 No.109</BadendIcon>
        </td>
        <td>
            冤罪の獄死 (冤獄而死)
        </td>
        <td>
            あなたは武器密売の元締めの一味とみなされた。<br>
            敵に通じ国に背いた疑いで、死ぬまで牢に入れられた。<br>
            ついでに言うと、小竹は無事に嫌疑が晴れて釈放された。<br>
        </td>
        <td>
            <li>
                🚩<MarkdownWrapper>[留学について](/ja/event/simple/2-02-1-留學討論)</MarkdownWrapper>で崆峒派に留学し、
                <MarkdownWrapper>[郁竹の帰郷](/ja/event/simple/2-04-2-郁竹返家)</MarkdownWrapper>の
                <MarkdownWrapper>[帰郷の道中](/ja/event/simple/2-04-2-返家路程)</MarkdownWrapper>または
                <MarkdownWrapper>[崆峒へ戻る](/ja/event/simple/2-04-2-返回崆峒)</MarkdownWrapper>で、
                ランダムで<MarkdownWrapper>[「戦：官兵」](/ja/event/simple/2-04-2-返家路程#遇捕快)</MarkdownWrapper>が発生して敗北する。
            </li>
        </td>
        <td class="bd-empty">
            -
        </td>
    </tr>
    <tr>
        <td id="生死簿-No.110">
            <details class="bd-toggle"><summary aria-label="展開または折りたたみ"></summary></details>
            <BadendIcon :no="110">生死簿 No.110</BadendIcon>
        </td>
        <td>
            灰燼と消える (灰飛湮滅)
        </td>
        <td>
            想うは公子の往時、小竹は嫁いだばかり、雄姿英発。<br>
            鉄鎚とマフラー、談笑のうちに、趙活は灰燼と消えた。
        </td>
        <td>
            <li>🚩<MarkdownWrapper>[留学について](/ja/event/simple/2-02-1-留學討論)</MarkdownWrapper>で崆峒派に留学する。</li>
            <li><Girl3Icon>虞小梅</Girl3Icon>ルートで<MarkdownWrapper>[郁竹の帰郷準備](/ja/event/simple/2-04-1-郁竹返家準備)</MarkdownWrapper>が発生する。</li>
            <li>
                <MarkdownWrapper>[郁竹の帰郷](/ja/event/simple/2-04-2-郁竹返家)</MarkdownWrapper>の
                <MarkdownWrapper>[家族の反目](/ja/event/simple/2-04-2-家人反目)</MarkdownWrapper>で、<br>
                想い人が<Girl6Icon>郁竹</Girl6Icon>ではなく、👉「小竹の一家をぶん殴る」を選ぶ。<br>
                続いて発生する🆚「戦：余公子」に勝利し、さらに🆚「戦：郁竹」に敗北する。
            </li>
        </td>
        <td>
            <b>元ネタ：</b>蘇軾「念奴嬌・赤壁懐古」:<br>
            遥かに想う公瑾の当年、小喬初めて嫁し、雄姿英発。<br>
            羽扇綸巾、談笑の処、強虜は灰飛煙滅す。
        </td>
    </tr>
    <tr>
        <td id="生死簿-No.111">
            <details class="bd-toggle"><summary aria-label="展開または折りたたみ"></summary></details>
            <BadendIcon :no="111">生死簿 No.111</BadendIcon>
        </td>
        <td>
            試し斬りの犠牲者 (試劍的犧牲品)
        </td>
        <td>
            名剣は人を斬り血を吸わせてこそ真の切れ味を得る（刃開き）、と信じ込む狂人がいる。<br>
            かくして通りすがりの不運なあなたは、あえなくその犠牲となった。
        </td>
        <td>
            <li>🚩<MarkdownWrapper>[留学について](/ja/event/simple/2-02-1-留學討論)</MarkdownWrapper>で崆峒派に留学</li>
            <li>🚩鉄拳巷を訪れた回数≥4</li>
            <li><Girl6Icon>郁竹</Girl6Icon>好感≥25</li>
            <li>🚩神兵帖の進行度=0 (<MarkdownWrapper>[神兵帖シリーズイベント](/ja/event/simple/2-05-3-神兵帖系列事件)</MarkdownWrapper>を参照)</li>
            <li>2年目5月下旬から6月中旬に「鉄拳巷」コマンドを選び、<MarkdownWrapper>[「神兵会の招待状」](/ja/event/simple/2-05-3-神兵會請帖)</MarkdownWrapper>イベントを発生させる</li>
            <li>イベント中の🆚鍛冶屋との対決で敗北する</li>
        </td>
        <td class="bd-empty">
            -
        </td>
    </tr>
    <tr>
        <td id="生死簿-No.112">
            <details class="bd-toggle"><summary aria-label="展開または折りたたみ"></summary></details>
            <BadendIcon :no="112">生死簿 No.112</BadendIcon>
        </td>
        <td>
            小梅の謀殺 (小梅的謀殺)
        </td>
        <td>
            今日の小梅は悪い小梅だ。<br>
            悪人は悪事を働いても眉一つ動かさない。
        </td>
        <td>
            <li>🚩<MarkdownWrapper>[留学について](/ja/event/simple/2-02-1-留學討論)</MarkdownWrapper>で崆峒派に留学</li>
            <li>🚩神兵帖の進行度=1 (<MarkdownWrapper>[神兵会の招待状](/ja/event/simple/2-05-3-神兵會請帖)</MarkdownWrapper>を参照)</li>
            <li>🚩郁竹に無視された回数 (備考を参照) ≥2 になる</li>
            <li>その旬のうちに自分から鉄拳巷へ行って<MarkdownWrapper>[「郁竹の悩み」](/ja/event/simple/2-05-3-郁竹的煩惱)</MarkdownWrapper>を発生させない</li>
            <li>
                翌旬の行動回数≤2 のときに<MarkdownWrapper>[「崆峒の神雷剣」](/ja/event/simple/2-06-1-崆峒神雷劍)</MarkdownWrapper>が自動で発動し、<br>
                イベント中のダイスで【🎲＜30 「わっ！！」】を引く
            </li>
        </td>
        <td>
            <li>
                🚩郁竹に無視された回数:<br>
                🚩<MarkdownWrapper>[「郁竹が神兵鍛造を決意」](/ja/event/simple/2-05-3-神兵會請帖#神兵會請帖)</MarkdownWrapper>の発生後、<br>
                <MarkdownWrapper>[養成コマンド](/ja/system/training/)</MarkdownWrapper>の「鉄拳巷・鍛冶」に<br>
                加わる「郁竹の鍛剣」イベントで増える。
            </li>
        </td>
    </tr>
    <tr>
        <td id="生死簿-No.113">
            <details class="bd-toggle"><summary aria-label="展開または折りたたみ"></summary></details>
            <BadendIcon :no="113">生死簿 No.113</BadendIcon>
        </td>
        <td>
            国のために命を捧ぐ (為國捐軀)
        </td>
        <td>
            だが大宋の官家があなたに感謝することはなく、<br>
            誰の記憶にも残らない。
        </td>
        <td>
            <li>
                <MarkdownWrapper>[襄陽行](/ja/event/simple/2-10-1-襄陽行#発動条件)</MarkdownWrapper>を発動する。
                イベントが<MarkdownWrapper>[宋金の揉め事](/ja/event/simple/2-10-1-宋金糾紛)</MarkdownWrapper>まで進んだ際、
                「自ら出る」を選び、🆚戦：胡嵩を発生させて対決に敗北する。
            </li>
        </td>
        <td class="bd-empty">
            -
        </td>
    </tr>
    <tr>
        <td id="生死簿-No.114">
            <details class="bd-toggle"><summary aria-label="展開または折りたたみ"></summary></details>
            <BadendIcon :no="114">生死簿 No.114</BadendIcon>
        </td>
        <td>
            新絶招の生贄 (新絕招的祭品)
        </td>
        <td>
            新たな絶招が世に出るたび、取るに足りない雑魚が何人か斬られ、<br>
            その技の凄まじさが示される。
        </td>
        <td>
            <li>🚩「夏侯蘭に師事する」(<MarkdownWrapper>[衣服が盗まれる](/ja/event/simple/2-04-1-衣服遭竊)</MarkdownWrapper>参照)</li>
          <li><MarkdownWrapper>[武林盟への対策](/ja/event/simple/3-12-1-武林盟對策)</MarkdownWrapper>で西武林盟の結成または徹底抗戦を決定した後、夏侯蘭の解説イベントで【🎲≥60 実戦解説】および【🎲＜50 くらった】を出す</li>
        </td>
        <td class="bd-empty">
            -
        </td>
    </tr>
    <tr>
        <td id="生死簿-No.115">
            <details class="bd-toggle"><summary aria-label="展開または折りたたみ"></summary></details>
            <BadendIcon :no="115">生死簿 No.115</BadendIcon>
        </td>
        <td>
            急死 (暴斃)
        </td>
        <td>
            相手は肋骨が折れ、この勝負は負けだと観念していた。<br>
            だがあなたはそれ以上にふがいなく、その場でぽっくり頓死した。
        </td>
        <td>
            <li>🚩「夏侯蘭に師事する」(<MarkdownWrapper>[衣服が盗まれる](/ja/event/simple/2-04-1-衣服遭竊)</MarkdownWrapper>参照)</li>
          <li>品性＜40</li>
          <li>3年目12月上旬の<MarkdownWrapper>[武林盟への対策](/ja/event/simple/3-12-1-武林盟對策)</MarkdownWrapper>の後、夏侯蘭の武功解説イベントで【🎲≥60 実戦解説】および【🎲≥50 回避】を出し、決闘に敗北する。</li>
        </td>
        <td class="bd-empty">
            -
        </td>
    </tr>
    <tr>
        <td id="生死簿-No.116">
            <details class="bd-toggle"><summary aria-label="展開または折りたたみ"></summary></details>
            <BadendIcon :no="116">生死簿 No.116</BadendIcon>
        </td>
        <td>
            猿も木から落ちる (人有失足)
        </td>
        <td>
            金烏上人に勝ったあなたが、あろうことか道端の山賊の手にかかって命を落とした。<br>
            その山賊たちはこれで江湖の伝説となり、<br>
            それぞれ何人もの妻を娶って家名を揚げた。
        </td>
        <td>
            3年目5月上旬、崆峒争奪戦の<MarkdownWrapper>[往路の道中](/ja/event/simple/3-05-1-去程路途)</MarkdownWrapper>で、大地図のランダムイベントで山賊に遭遇し、決闘に敗北する
        </td>
        <td class="bd-empty">
            -
        </td>
    </tr>
    <tr>
        <td id="生死簿-No.117">
            <details class="bd-toggle"><summary aria-label="展開または折りたたみ"></summary></details>
            <BadendIcon :no="117">生死簿 No.117</BadendIcon>
        </td>
        <td>
            玄功門の変 (玄功門之變)
        </td>
        <td>
            あなたは後に「玄功門の変」と呼ばれる崆峒の武装政変で命を落とし、<br>
            数え切れない無名の犠牲者の一人となった。<br>
            想い人は、あなたが自分のために駆けつけたことを最後まで知らなかった。
        </td>
        <td>
            3年目5月上旬、崆峒争奪戦で<MarkdownWrapper>[崆峒に到着](/ja/event/simple/3-05-1-抵達崆峒)</MarkdownWrapper>した際、千灯楼の刺客に包囲された場面で【🎲＜60 郁城を守る】を出し、決闘に敗北する
        </td>
        <td class="bd-empty">
            -
        </td>
    </tr>
    <tr>
        <td id="生死簿-No.118">
            <details class="bd-toggle"><summary aria-label="展開または折りたたみ"></summary></details>
            <BadendIcon :no="118">生死簿 No.118</BadendIcon>
        </td>
        <td>
            鞭打たれて死ぬ (鞭死)
        </td>
        <td>
            荊紅はあなたを倒し、灯をともして初めて、<br>
            斬り合っていた相手が夏侯蘭ではなく、<br>
            あなたのような醜い代物だったと気づいた。<br>
            激怒した彼女は、あなたの死体を鞭打ち、どろどろの血肉の塊に変わるまでやめなかった。
        </td>
        <td>
            3年目5月上旬、崆峒争奪戦の<MarkdownWrapper>[鎮魂獄襲撃](/ja/event/simple/3-05-1-劫鎮魂獄)</MarkdownWrapper>で、決闘で荊紅に敗北する
        </td>
        <td class="bd-empty">
            -
        </td>
    </tr>
    <tr>
        <td id="生死簿-No.119">
            <details class="bd-toggle"><summary aria-label="展開または折りたたみ"></summary></details>
            <BadendIcon :no="119">生死簿 No.119</BadendIcon>
        </td>
        <td>
            最後の藁 (稻草)
        </td>
        <td>
            あなたは崆峒山で魂を散らし、首は唐門への見せしめに送り返された。<br>
            新旧の恨みが重なって師兄弟たちは理性を失い、<br>
            崆峒へ攻め上って双方深手を負い、眉山へ引き返す途上で<br>
            千灯楼に挟み撃ちされ、全滅した。
        </td>
        <td>
            <li>ルート1: <MarkdownWrapper>[崆峒争奪戦](/ja/event/simple/3-05-1-崆峒爭奪戰)</MarkdownWrapper>の<Girl6Icon>郁竹</Girl6Icon>ルートで、
                金烏上人が自ら掌派人を名乗った後の<MarkdownWrapper>[崆峒の弟子たちとの対決](/ja/event/simple/3-05-1-崆峒神威-竹線#眾人圍殺)</MarkdownWrapper>に敗北する</li>
            <li>ルート2: <MarkdownWrapper>[崆峒争奪戦](/ja/event/simple/3-05-1-崆峒爭奪戰)</MarkdownWrapper>の<Girl6Icon>郁竹</Girl6Icon>ルートで、
                崆峒の半雨屏での<MarkdownWrapper>[金烏上人との対決](/ja/event/simple/3-05-1-崆峒神威-竹線#戰金烏上人)</MarkdownWrapper>が15ラウンドに達するか、敗北する</li>
        </td>
        <td class="bd-empty">
            -
        </td>
    </tr>
    <tr>
        <td id="生死簿-No.120">
            <details class="bd-toggle"><summary aria-label="展開または折りたたみ"></summary></details>
            <BadendIcon :no="120">生死簿 No.120</BadendIcon>
        </td>
        <td>
            探検隊全滅 (探險隊全滅)
        </td>
        <td>
            冒険とは、胸の高鳴りや血のたぎりだけではなく、危険も伴うものだ。
        </td>
        <td>
            <li>🚩崆峒探検隊の回数≥4</li>
          <li>崆峒探検隊のランダムイベントで奪魄森林の探検が発生し、【🎲≥90 小梅】以外の目を出す</li>
        </td>
        <td class="bd-empty">
            -
        </td>
    </tr>
    <tr>
        <td id="生死簿-No.121">
            <details class="bd-toggle"><summary aria-label="展開または折りたたみ"></summary></details>
            <BadendIcon :no="121">生死簿 No.121</BadendIcon>
        </td>
        <td>
            壁に激突して死ぬ (撞牆死)
        </td>
        <td>
            あなたは壁にめり込み、ほじくり出せなくなった。
        </td>
        <td>
            崆峒に留学して<MarkdownWrapper>[「初めての鉄拳巷」](/ja/event/simple/2-03-1-初入鐵拳巷)</MarkdownWrapper>を発生させた際に「割って入る」を選び、決闘に勝利した後のダイスで【🎲＜30 死んでしまった】を出す
        </td>
        <td class="bd-empty">
            -
        </td>
    </tr>
    <tr>
        <td id="生死簿-No.122">
            <details class="bd-toggle"><summary aria-label="展開または折りたたみ"></summary></details>
            <BadendIcon :no="122">生死簿 No.122</BadendIcon>
        </td>
        <td>
            餓死
        </td>
        <td>
            秘境に落ちた者のすべてに、生きて脱出する機会があるわけではない。<br>
            たとえばあなたには、その運がなかった。
        </td>
        <td>
            <li>📕十八種奇兵鍛法雑記LV≥3</li>
          <li>崆峒の鉄拳巷で「雑匠」コマンドを選ぶとランダム発生</li>
        </td>
        <td class="bd-empty">
            -
        </td>
    </tr>
</tbody>
</table>

</div>

資料来源：

バハムート－[【攻略】v1.05生死簿汗青書整理(有雷)](https://forum.gamer.com.tw/C.php?bsn=73317&snA=3647&tnum=3&subbsn=3)、[活俠傳事件分岐資料庫](https://mortal-web-database.vercel.app/)

::: warning
これは施工中ページです。さらなるコンテンツをお待ちください。
:::

<!-- 検索・移動・カード表示の処理は zh 版 docs/event/badends/index.md と同じ。各処理の理由はそちらのコメントを参照 -->
<script setup>
import { onMounted, onUnmounted } from 'vue'
import { findRanges, setHighlight, clearHighlight } from '/.vitepress/theme/script/textHighlight.js'

function alignRow(onlyIfCovered) {
  const id = decodeURIComponent(location.hash.slice(1))
  if (!id.startsWith('生死簿-No.')) return
  const td = document.getElementById(id)
  const bar = td?.closest('.badend-list')?.querySelector('.bd-bar')
  if (!bar || td.parentElement.hidden) return
  const barBottom = parseFloat(getComputedStyle(bar).top) + bar.offsetHeight
  const rowTop = td.parentElement.getBoundingClientRect().top
  if (onlyIfCovered && rowTop >= barBottom) return
  window.scrollTo({ top: window.scrollY + rowTop - barBottom - 12, behavior: 'instant' })
}

function onHashChange() {
  setTimeout(() => alignRow(true), 600)
}

onMounted(() => {
  window.addEventListener('hashchange', onHashChange)
  if (!location.hash) return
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
  clearHighlight('bd-hit')
})

function closeJumpMenu(e) {
  if (e.target.closest('a')) e.currentTarget.closest('details').open = false
}

function onSearch(e) {
  if (e.isComposing) return
  filterRows(e.target.closest('.badend-list'), e.target.value)
}

function clearSearch(e) {
  const list = e.currentTarget.closest('.badend-list')
  list.querySelector('.bd-search').value = ''
  filterRows(list, '')
}

function filterRows(list, query) {
  list.querySelector('.bd-jump').open = false
  const listTop = list.getBoundingClientRect().top
  const barTop = list.querySelector('.bd-bar').getBoundingClientRect().top
  if (barTop > listTop) window.scrollBy({ top: listTop - barTop, behavior: 'instant' })
  const keys = query.toLowerCase().split(/\s+/).filter(Boolean)
  for (const row of list.querySelectorAll('tbody tr')) {
    row.hidden = !keys.every((k) => row.textContent.toLowerCase().includes(k))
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

function markKeys(list, keys) {
  const rows = keys.length ? [...list.querySelectorAll('tbody tr:not([hidden])')] : []
  setHighlight('bd-hit', rows.flatMap((row) => findRanges(row, keys)))
}
</script>

<style>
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
.vp-doc .badend-list tbody tr[hidden] { display: none !important; }
.vp-doc .badend-list td > li { margin-left: 1.1em; }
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
  min-width: 68px;
  height: 42px;
  margin: 0;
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
.vp-doc .badend-list tbody tr > td:first-child { pointer-events: none; }
.vp-doc .badend-list tbody tr > td:first-child > * { pointer-events: auto; }
@media screen and (min-width: 960px) {
  .vp-doc .badend-list tbody tr > td:first-child { border-top: 90px solid transparent; margin-top: -90px; }
}
@media screen and (min-width: 1280px) {
  .vp-doc .badend-list tbody tr > td:first-child { border-top: 40px solid transparent; margin-top: -40px; }
}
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
@media screen and (max-width: 767px) {
  .vp-doc .badend-list :is(table, thead, tbody, tr, td, th) {
    display: block;
    width: auto;
  }
  .vp-doc .badend-list table { overflow: visible; }
  .vp-doc .badend-list thead { display: none; }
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
  .vp-doc .badend-list tr > :nth-child(4)::before { content: "\9054\6210\689D\4EF6"; }
  .vp-doc .badend-list tr > :nth-child(5)::before { content: "\5099\8A3B"; }
  :lang(zh-Hans) .vp-doc .badend-list tr > :nth-child(4)::before { content: "\8FBE\6210\6761\4EF6"; }
  :lang(zh-Hans) .vp-doc .badend-list tr > :nth-child(5)::before { content: "\5907\6CE8"; }
  :lang(ja) .vp-doc .badend-list tr > :nth-child(4)::before { content: "\9054\6210\6761\4EF6"; }
  :lang(ja) .vp-doc .badend-list tr > :nth-child(5)::before { content: "\5099\8003"; }
  .vp-doc .badend-list tr > .bd-empty { display: none; }
  .vp-doc .badend-list tr:has(.bd-toggle:not([open])) > :nth-child(n+3) { display: none; }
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
