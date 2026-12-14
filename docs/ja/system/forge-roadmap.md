---
title: 開発項目ロードマップ
description: 鍛冶場・煉丹房の開発ロードマップと各項目の数値
aside: true
outline: [2, 2]
sidebar: false
borderless: true
tags:
    - Forge Roadmap
    - forge roadmap
    - development
    - forge
    - pills
---

# {{ $frontmatter.title }}
- 開発ツリーの項目をクリックすると、その項目の数値表・入手方法・備考が開く。
- カードと線の色は開発の段階を表す：第1段階は緑、第2段階は橙、第3段階は赤。

<!-- データは .vitepress/theme/data/forge/<category>.js。日本語の文字は同じファイルの { root, ja, en } の ja に書く -->

## 鍛冶場 - 装備 - 武器
<ForgeRoot category="weapon" />

## 鍛冶場 - 装備 - 防具
<ForgeRoot category="armor" />

## 鍛冶場 - 暗器 - 平射
<ForgeRoot category="dart" />

## 鍛冶場 - 暗器 - 投射
<ForgeRoot category="throw" />

## 鍛冶場 - 暗器 - 罠
<ForgeRoot category="trap" />

## 煉丹房 - 毒薬
<ForgeRoot category="poison" />

## 煉丹房 - 霊丹
<ForgeRoot category="medicine" />

## 関連典故
::: details 密々綴
- [密々綴](#密密縫)の典故は、唐代の詩人・孟郊の楽府作品『遊子吟』に由来する：
    > 慈母手中線、遊子身上衣。<br>
    > 臨行密密縫、意恐遅遅帰。<br>
    > 誰言寸草心、報得三春暉。

    - 解釈：
        > 慈母が自ら一針一針縫い上げ、旅立つ子の衣を仕立てる。<br>出立を前にしてもなお細かく密に縫い続けるのは、子の帰りが遅くなるのではないかと案じているからだ。<br>小さな草のように微力な子の孝心が、春の陽ざしのように温かい母の恩に報いられるなどと誰が言えようか。

        - 夏侯蘭の心の奥底にある本質が、今もなお慈母であることを暗示している。
        - また、<MarkdownWrapper>||夏侯蘭がたとえ復讐を果たしても生きて[趙活](/ja/people/characters/player)と雪山を離れるつもりはなく、未来で[密々綴](#密密縫)を自分の代わりに[趙活](/ja/people/characters/player)のそばに寄り添わせようとしている||</MarkdownWrapper>ことも暗示しているようだ。

:::

## 備考
- 開発項目を取り消すと、投資済みの鍛造/煉丹ポイントの90%、銀両の90%が返却される。
- 丹薬は精錬した後に飲まなければ売却でき、[唐惟元](/ja/people/characters/brother4)（四師兄）のぼったくり買取価格であってもなかなかの純利益が出る。丹薬の精錬に熟達すれば金欠時の金策手段となり、稼ぎの効率は行商にも引けを取らない。
- 項目を一度解放した後なら、取り消して開発し直す際に解放条件のレベルを再度満たす必要はない。ただし項目自体は正しく揃える必要があり、たとえば護心鏡は唐門制服が開発中であることを要する。
- 解放できるのは入手済みの項目だけで、未入手なら開発条件を満たしていても、将来入手した時点で自動的に解放されることはない。
- 本記事のデータは[活俠傳資料彙総](https://docs.google.com/spreadsheets/d/10wN_Kfusr5ipzXVzvNewsPHmn3HNCNUtqME26t94I4o)、[活俠傳事件及分歧整理](https://docs.google.com/spreadsheets/d/1YZRvCuf7ar5eqHCEJoVRdD1uxhTtkKBBCuF_0O0OdNg)、[活俠傳事件分岐資料庫](https://mortal-web-database.vercel.app/)を参考に作成。
