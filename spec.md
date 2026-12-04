# 開発者向け仕様書（仮）

3つのシステムは，京葉線システムと同じ形のリソース名とページ遷移にそろえる．
データは app5.js の中の変数（配列）に記録する．
リソース名の `:number` は，配列の何番目のデータかを表す番号で，0から数える．
追加・更新・削除のあとは，どのシステムも一覧表示のページに戻る．

## 1. 時間割管理システム

### 概要

大学の授業を曜日と時限ごとに登録して，一覧で確認するシステムである．
授業を選ぶと，教室や担当教員を確認できる．授業の追加・編集・削除もできる．

### データ構造

変数名：`timetable`

項目名 | 型 | 内容
-|-|-
id | 数値 | 授業を識別する番号
day | 文字列 | 曜日（月〜金）
period | 数値 | 時限
subject | 文字列 | 科目名
room | 文字列 | 教室
teacher | 文字列 | 担当教員

### HTTPメソッドとリソース名一覧

機能 | メソッド | リソース名 | 表示するもの
-|-|-|-
一覧表示 | GET | /timetable | timetable.ejs
新規登録フォーム | GET | /timetable/create | public/timetable_new.html
詳細表示 | GET | /timetable/:number | timetable_detail.ejs
新規登録 | POST | /timetable | 一覧に戻る
編集フォーム | GET | /timetable/edit/:number | timetable_edit.ejs
更新 | POST | /timetable/update/:number | 一覧に戻る
削除 | GET | /timetable/delete/:number | 一覧に戻る

### ページ遷移図

```mermaid
stateDiagram-v2
    [*] --> 一覧表示
    一覧表示 --> 詳細表示: 科目名からリンク
    一覧表示 --> 新規登録フォーム: 追加リンク
    新規登録フォーム --> 一覧表示: 登録ボタン
    詳細表示 --> 編集フォーム: 編集リンク
    編集フォーム --> 一覧表示: 更新ボタン
    詳細表示 --> 一覧表示: 削除リンク
    詳細表示 --> 一覧表示: 一覧に戻るリンク
```

### リソース名ごとの機能の詳細

- GET /timetable：`timetable` の全データを表にして表示する．科目名に詳細表示へのリンクを付ける．
- GET /timetable/create：新規登録フォームのページに移動する．
- GET /timetable/:number：指定した番号の授業の全項目を表示する．編集と削除のリンクを付ける．
- POST /timetable：フォームの値を受け取り，新しいidを付けて `timetable` の最後に追加する．
- GET /timetable/edit/:number：指定した番号の授業の値を入れた状態で，編集フォームを表示する．
- POST /timetable/update/:number：フォームの値で，指定した番号の授業を書き換える．
- GET /timetable/delete/:number：指定した番号の授業を `timetable` から削除する．

## 2. 好きなアーティスト図鑑システム

### 概要

好きなアーティストを登録して，一覧で確認するシステムである．
アーティストを選ぶと，ジャンルやデビュー年，代表曲を確認できる．アーティストの追加・編集・削除もできる．

### データ構造

変数名：`artists`

項目名 | 型 | 内容
-|-|-
id | 数値 | アーティストを識別する番号
name | 文字列 | アーティスト名
genre | 文字列 | ジャンル
debut | 数値 | デビュー年
song | 文字列 | 代表曲

### HTTPメソッドとリソース名一覧

機能 | メソッド | リソース名 | 表示するもの
-|-|-|-
一覧表示 | GET | /artists | artists.ejs
新規登録フォーム | GET | /artists/create | public/artists_new.html
詳細表示 | GET | /artists/:number | artists_detail.ejs
新規登録 | POST | /artists | 一覧に戻る
編集フォーム | GET | /artists/edit/:number | artists_edit.ejs
更新 | POST | /artists/update/:number | 一覧に戻る
削除 | GET | /artists/delete/:number | 一覧に戻る

### ページ遷移図

```mermaid
stateDiagram-v2
    [*] --> 一覧表示
    一覧表示 --> 詳細表示: アーティスト名からリンク
    一覧表示 --> 新規登録フォーム: 追加リンク
    新規登録フォーム --> 一覧表示: 登録ボタン
    詳細表示 --> 編集フォーム: 編集リンク
    編集フォーム --> 一覧表示: 更新ボタン
    詳細表示 --> 一覧表示: 削除リンク
    詳細表示 --> 一覧表示: 一覧に戻るリンク
```

### リソース名ごとの機能の詳細

- GET /artists：`artists` の全データを表にして表示する．アーティスト名に詳細表示へのリンクを付ける．
- GET /artists/create：新規登録フォームのページに移動する．
- GET /artists/:number：指定した番号のアーティストの全項目を表示する．編集と削除のリンクを付ける．
- POST /artists：フォームの値を受け取り，新しいidを付けて `artists` の最後に追加する．
- GET /artists/edit/:number：指定した番号のアーティストの値を入れた状態で，編集フォームを表示する．
- POST /artists/update/:number：フォームの値で，指定した番号のアーティストを書き換える．
- GET /artists/delete/:number：指定した番号のアーティストを `artists` から削除する．

## 3. 所持ゲーム管理システム

### 概要

自分が持っているゲームを登録して，一覧で確認するシステムである．
ゲームを選ぶと，機種やプレイ状況を確認できる．ゲームの追加・編集・削除もできる．

### データ構造

変数名：`games`

項目名 | 型 | 内容
-|-|-
id | 数値 | ゲームを識別する番号
name | 文字列 | ゲーム名
genre | 文字列 | ジャンル
year | 数値 | 発売年
platform | 文字列 | 機種
status | 文字列 | プレイ状況（未プレイ，プレイ中，クリア済み）

### HTTPメソッドとリソース名一覧

機能 | メソッド | リソース名 | 表示するもの
-|-|-|-
一覧表示 | GET | /games | games.ejs
新規登録フォーム | GET | /games/create | public/games_new.html
詳細表示 | GET | /games/:number | games_detail.ejs
新規登録 | POST | /games | 一覧に戻る
編集フォーム | GET | /games/edit/:number | games_edit.ejs
更新 | POST | /games/update/:number | 一覧に戻る
削除 | GET | /games/delete/:number | 一覧に戻る

### ページ遷移図

```mermaid
stateDiagram-v2
    [*] --> 一覧表示
    一覧表示 --> 詳細表示: ゲーム名からリンク
    一覧表示 --> 新規登録フォーム: 追加リンク
    新規登録フォーム --> 一覧表示: 登録ボタン
    詳細表示 --> 編集フォーム: 編集リンク
    編集フォーム --> 一覧表示: 更新ボタン
    詳細表示 --> 一覧表示: 削除リンク
    詳細表示 --> 一覧表示: 一覧に戻るリンク
```

### リソース名ごとの機能の詳細

- GET /games：`games` の全データを表にして表示する．ゲーム名に詳細表示へのリンクを付ける．
- GET /games/create：新規登録フォームのページに移動する．
- GET /games/:number：指定した番号のゲームの全項目を表示する．編集と削除のリンクを付ける．
- POST /games：フォームの値を受け取り，新しいidを付けて `games` の最後に追加する．
- GET /games/edit/:number：指定した番号のゲームの値を入れた状態で，編集フォームを表示する．
- POST /games/update/:number：フォームの値で，指定した番号のゲームを書き換える．
- GET /games/delete/:number：指定した番号のゲームを `games` から削除する．

### 備考

現在のプログラムは，第8回で作った GET /games_add で追加している．
この仕様に合わせて，POST /games での追加に作り直す予定である．