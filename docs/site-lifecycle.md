# 演奏会サイトの作り方（ティザー → 正式版）

CNCN の演奏会サイトは、毎回「ティザー」と「正式版」の 2 段階で公開する。
CNCN 5.0（`cncn/promo-2026-cncn5`）がこの流れで作った最初のサイトなので、次回（CNCN 6.0 など）はこれをコピーして始める。

サイトの追加そのもの（Firebase Hosting の site 作成、`firebase.json`、GitHub Actions の filter）は [README](../README.md) の「新しいサイトの追加」を見る。

## 1. ティザー（チケット販売前）

1 枚のページに、タイトル、キャッチコピー、開催日、会場、チケット販売までのカウントダウン、ティザー動画を出す。記事（`Main.js`）はまだ無い。

| 要素 | ファイル | CNCN 5.0 で入れた PR |
|---|---|---|
| 開催日・会場・キャッチコピー・背景画像 | `src/components/Header.js`, `src/images/*-bg.jpg`, `src/assets/scss/layout/_bg.scss` | #7〜#11, #13 |
| チケット販売までのカウントダウン | `src/components/util/Countdown.js`, `util/timeLeft.mjs`（テストは `util/timeLeft.test.mjs`） | #7 |
| OGP | `src/pages/index.js` の `Head`, `src/images/*-ogp.jpg`, `gatsby-config.js` の `siteUrl` | #12 |
| ティザー動画のボタンとモーダル | `src/components/VideoModal.js`, `src/assets/scss/layout/_video-modal.scss` | #14 |

ティザー動画のモーダルは、正式版に切り替えたとき（#18）に削除した。次回使うときは、#14 のコミットから取り出す。

```bash
git show f818eaf:cncn/promo-2026-cncn5/src/components/VideoModal.js
git show f818eaf:cncn/promo-2026-cncn5/src/assets/scss/layout/_video-modal.scss
```

あわせて `main.scss` に `@import 'layout/video-modal';` を足し、`Header.js` のナビにボタンを、`index.js` にモーダルの開閉の state を戻す（#14 の差分を見る）。

## 2. 正式版（チケット販売開始後）

CNCN 4.0 と同じ形にする。ナビから記事を開く。

- `src/components/Main.js` に記事を書く
  - CONCEPT: 紹介文。ティザー動画はここに埋め込む
  - Stage: 1st / 2nd / 3rd Session をタブで切り替える。曲目、料金、出演者
  - Access: 会場の地図画像
  - Ticket: チケットサイトへのリンク
- `src/pages/index.js` に記事の開閉の state を持たせる
- `Header.js`
  - カウントダウンを外す（販売が始まったら不要）
  - 各セッションの開始時刻を出す
  - ナビを記事へのリンクにする。ティザー動画のボタンは、CONCEPT に動画を埋め込んだので外す
- 記事の内容はチケットサイト（CNCN 5.0 は LivePocket）の公演ページに合わせる

## 3. 演奏会の直前

- Session Docs（楽曲解説とパンフレット）の記事を足す。CNCN 4.0 の `Main.js` の `session-docs` を参照
