# webpro_06

Webプログラミングのレポートで作った「Webアプリ集」のリポジトリである．
一覧表示をもとにした，次の3つのWebアプリケーションをまとめている．

システム | 内容
-|-
時間割管理システム | 大学の授業を前期・後期に分けて登録し，時間割表と合計単位を確認する
好きなアーティスト図鑑システム | 好きなアーティストを登録し，ジャンルごとに確認する
所持ゲーム管理システム | 持っているゲームとプレイ状況を登録し，クリア率を確認する

3つとも，一覧・詳細表示・追加・変更・削除を，同じ形のリソース名とページ遷移（統一した操作）でできるようにしている．
データはプログラムの中の変数に記録する．

- ソースコード：https://github.com/shintaroyamaguchi-6/webpro_06

![トップページ](docs/images/admin_top.png)

## 仕様書

仕様書は `docs` フォルダにある．

読む人 | 仕様書
-|-
利用者向け（代表として時間割管理システム） | [docs/user.md](docs/user.md)
管理者向け | [docs/admin.md](docs/admin.md)
開発者向け（時間割管理システム） | [docs/dev_timetable.md](docs/dev_timetable.md)
開発者向け（好きなアーティスト図鑑システム） | [docs/dev_artists.md](docs/dev_artists.md)
開発者向け（所持ゲーム管理システム） | [docs/dev_games.md](docs/dev_games.md)

## 動かし方

くわしくは [管理者向け仕様書](docs/admin.md) を見ること．

```text
git clone https://github.com/shintaroyamaguchi-6/webpro_06.git
cd webpro_06
npm install
node app5.js
```

起動したら，Webブラウザで http://localhost:8080/ を開く．

## 主なファイル

ファイル・フォルダ | 役割
-|-
app5.js | サーバのプログラム（3つのシステムとトップページ）
views/ | ページのテンプレート（EJS）
public/ | 新規登録のページと，見た目を決める style.css
docs/ | 仕様書と，仕様書で使う画像

このほかのファイル（`app.js` などや，`public` の中の練習用のファイル）は，授業の練習で作ったものである．
