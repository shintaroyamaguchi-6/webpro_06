"use strict";
const express = require("express");
const app = express();

app.set('view engine', 'ejs');
app.use("/public", express.static(__dirname + "/public"));
app.use(express.urlencoded({ extended: true })); 

app.get("/hello1", (req, res) => {
  const message1 = "Hello world";
  const message2 = "Bon jour";
  res.render('show', { greet1:message1, greet2:message2});
});

app.get("/hello2", (req, res) => {
  res.render('show', { greet1:"Hello world", greet2:"Bon jour"});
});

app.get("/icon", (req, res) => {
  res.render('icon', { filename:"./public/Apple_logo_black.svg", alt:"Apple Logo"});
});

app.get("/omikuji1", (req, res) => {
  const num = Math.floor( Math.random() * 6 + 1 );
  let luck = '';
  if( num==1 ) luck = '大吉';
  else if( num==2 ) luck = '中吉';

  res.send( '今日の運勢は' + luck + 'です' );
});

app.get("/omikuji2", (req, res) => {
  const num = Math.floor( Math.random() * 6 + 1 );
  let luck = '';
  if( num==1 ) luck = '大吉';
  else if( num==2 ) luck = '中吉';

  res.render( 'omikuji2', {result:luck} );
});

app.get("/janken", (req, res) => {
  let hand = req.query.hand;
  let win = Number( req.query.win );
  let total = Number( req.query.total );
  console.log( {hand, win, total});
  const num = Math.floor( Math.random() * 3 + 1 );
  let cpu = '';
  let judgement = '';
  if( num==1 ) cpu = 'グー';
  else if( num==2 ) cpu = 'チョキ';
  else cpu = 'パー';
  // ここに勝敗の判定を入れる
  // 以下の数行は人間の勝ちの場合の処理なので，
  // 判定に沿ってあいこと負けの処理を追加する
  judgement = '勝ち';
  win += 1;
  total += 1;
  const display = {
    your: hand,
    cpu: cpu,
    judgement: judgement,
    win: win,
    total: total
  }
  res.render( 'janken', display );
});

app.get("/janken2", (req, res) => {
  let hand = req.query.hand;
  let win = Number( req.query.win );
  let total = Number( req.query.total );
  console.log( {hand, win, total});
  const num = Math.floor( Math.random() * 3 + 1 );
  let cpu = '';
  let judgement = '';
  if( num==1 ) cpu = 'グー';
  else if( num==2 ) cpu = 'チョキ';
  else cpu = 'パー';

  // 勝敗の判定
  if( hand == cpu ) {
    judgement = 'あいこ';
  } else if( (hand=='グー' && cpu=='チョキ') ||
             (hand=='チョキ' && cpu=='パー') ||
             (hand=='パー' && cpu=='グー') ) {
    judgement = '勝ち';
    win += 1;
  } else {
    judgement = '負け';
  }
  total += 1;

  const display = {
    your: hand,
    cpu: cpu,
    judgement: judgement,
    win: win,
    total: total
  }
  res.render( 'janken2', display );
});

let station = [
  { id:1, code:"JE01", name:"東京駅"},
  { id:2, code:"JE07", name:"舞浜駅"},
  { id:3, code:"JE12", name:"新習志野駅"},
  { id:4, code:"JE13", name:"幕張豊砂駅"},
  { id:5, code:"JE14", name:"海浜幕張駅"},
  { id:6, code:"JE05", name:"新浦安駅"},
];

app.get("/keiyo", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  res.render('db2', { data: station });
});

app.get("/keiyo_add", (req, res) => {
    let id = req.query.id;
    let code = req.query.code;
    let name = req.query.name;

    let newdata = { id: id, code: code, name: name };
    station.push(newdata);

    res.render("db2", { data: station });
});

let station2 = [
  { id:1, code:"JE01", name:"東京駅", change:"総武本線，中央線，etc", passengers:403831, distance:0 },
  { id:2, code:"JE02", name:"八丁堀駅", change:"日比谷線", passengers:31071, distance:1.2 },
  { id:3, code:"JE05", name:"新木場駅", change:"有楽町線，りんかい線", passengers:67206, distance:7.4 },
  { id:4, code:"JE07", name:"舞浜駅", change:"舞浜リゾートライン", passengers:76156,distance:12.7 },
  { id:5, code:"JE12", name:"新習志野駅", change:"", passengers:11655, distance:28.3 },
  { id:6, code:"JE17", name:"千葉みなと駅", change:"千葉都市モノレール", passengers:16602, distance:39.0 },
  { id:7, code:"JE18", name:"蘇我駅", change:"内房線，外房線", passengers:31328, distance:43.0 },
];

app.get("/keiyo2", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  res.render('keiyo2', {data: station2} );
});
app.get("/keiyo2/create", (req, res) => {
  res.redirect('/public/keiyo2_new.html');
});

app.get("/keiyo2/:number", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  const number = req.params.number;
  const detail = station2[ number ];
  res.render('keiyo2_detail', {id: number, data: detail} );
});

app.post("/keiyo2", (req, res) => {
  const id = station2.length + 1;
  const code = req.body.code;
  const name = req.body.name;
  const change = req.body.change;
  const passengers = req.body.passengers;
  const distance = req.body.distance;
  station2.push( { id: id, code: code, name: name, change: change, passengers: passengers, distance: distance } );
  console.log( station2 );
  res.redirect('/keiyo2');
});

app.get("/keiyo2/edit/:number", (req, res) => {
  const number = req.params.number;
  const detail = station2[ number ];
  res.render('keiyo2_edit', {id: number, data: detail} );
});

app.post("/keiyo2/update/:number", (req, res) => {
  station2[req.params.number].code = req.body.code;
  station2[req.params.number].name = req.body.name;
  station2[req.params.number].change = req.body.change;
  station2[req.params.number].passengers = req.body.passengers;
  station2[req.params.number].distance = req.body.distance;
  console.log( station2 );
  res.redirect('/keiyo2');
});

app.get("/keiyo2/delete/:number", (req, res) => {
  // 本来は削除の確認ページを表示する
  // 本来は削除する番号が存在するか厳重にチェックする
  station2.splice( req.params.number, 1 );
  res.redirect('/keiyo2');
});



// ==============================
// 3つのシステムで共通に使う関数
// ==============================

// 配列の中のidの最大値+1を返す（削除したあとでもidが重ならないようにするため）
function nextId( array ) {
  let id = 1;
  for( let row of array ) {
    if( row.id >= id ) id = row.id + 1;
  }
  return id;
}

// メッセージのページを表示する（データが見つからないときなど）
function showMessage( res, message, back ) {
  res.render('message', {message: message, back: back} );
}

// ==============================
// 好きなアーティスト図鑑システム
// ==============================

let artists = [
  { id:1, name:"YOASOBI", genre:"J-POP", debut:2019, song:"夜に駆ける" },
  { id:2, name:"Official髭男dism", genre:"J-POP", debut:2018, song:"Pretender" },
  { id:3, name:"King Gnu", genre:"ロック", debut:2019, song:"白日" },
  { id:4, name:"Ado", genre:"J-POP", debut:2020, song:"うっせぇわ" },
  { id:5, name:"back number", genre:"ロック", debut:2011, song:"高嶺の花子さん" },
];

// 一覧（?genre=ジャンル名 でジャンルを絞り込める）
app.get("/artists", (req, res) => {
  const genre = req.query.genre;
  let list = [];
  let genres = [];
  for( let i = 0; i < artists.length; i++ ) {
    if( !genres.includes( artists[i].genre ) ) genres.push( artists[i].genre );
    if( genre == undefined || artists[i].genre == genre ) {
      list.push( {number: i, data: artists[i]} );
    }
  }
  res.render('artists', {list: list, genres: genres, genre: genre} );
});

// 新規登録フォームの表示（/artists/:number より前に書く）
app.get("/artists/create", (req, res) => {
  res.redirect('/public/artists_new.html');
});

// 詳細
app.get("/artists/:number", (req, res) => {
  const number = Number( req.params.number );
  const detail = artists[ number ];
  if( detail == undefined ) {
    showMessage( res, '指定されたアーティストは見つかりません．', '/artists' );
    return;
  }
  res.render('artists_detail', {id: number, data: detail} );
});

// 新規登録の処理
app.post("/artists", (req, res) => {
  artists.push( { id: nextId( artists ), name: req.body.name, genre: req.body.genre,
    debut: Number( req.body.debut ), song: req.body.song } );
  console.log( artists );
  res.redirect('/artists');
});

// 編集フォームの表示
app.get("/artists/edit/:number", (req, res) => {
  const number = Number( req.params.number );
  const detail = artists[ number ];
  if( detail == undefined ) {
    showMessage( res, '指定されたアーティストは見つかりません．', '/artists' );
    return;
  }
  res.render('artists_edit', {id: number, data: detail} );
});

// 更新の処理
app.post("/artists/update/:number", (req, res) => {
  const number = Number( req.params.number );
  if( artists[ number ] == undefined ) {
    showMessage( res, '指定されたアーティストは見つかりません．', '/artists' );
    return;
  }
  artists[ number ].name = req.body.name;
  artists[ number ].genre = req.body.genre;
  artists[ number ].debut = Number( req.body.debut );
  artists[ number ].song = req.body.song;
  console.log( artists );
  res.redirect('/artists');
});

// 削除の確認画面の表示
app.get("/artists/delete/:number", (req, res) => {
  const number = Number( req.params.number );
  const detail = artists[ number ];
  if( detail == undefined ) {
    showMessage( res, '指定されたアーティストは見つかりません．', '/artists' );
    return;
  }
  res.render('artists_delete', {id: number, data: detail} );
});

// 削除の処理
app.post("/artists/delete/:number", (req, res) => {
  const number = Number( req.params.number );
  if( artists[ number ] == undefined ) {
    showMessage( res, '指定されたアーティストは見つかりません．', '/artists' );
    return;
  }
  artists.splice( number, 1 );
  console.log( artists );
  res.redirect('/artists');
});

// ==============================
// 所持ゲーム管理システム
// ==============================

const statuses = ["未プレイ", "プレイ中", "クリア済み"];

let games = [
  { id:1, name:"マインクラフト", genre:"サンドボックス", year:2011, platform:"Nintendo Switch", status:"プレイ中" },
  { id:2, name:"スプラトゥーン3", genre:"シューティング", year:2022, platform:"Nintendo Switch", status:"クリア済み" },
  { id:3, name:"マリオカート8 デラックス", genre:"レース", year:2017, platform:"Nintendo Switch", status:"クリア済み" },
  { id:4, name:"ゼルダの伝説 ティアーズ オブ ザ キングダム", genre:"アクションアドベンチャー", year:2023, platform:"Nintendo Switch", status:"プレイ中" },
  { id:5, name:"あつまれ どうぶつの森", genre:"コミュニケーション", year:2020, platform:"Nintendo Switch", status:"プレイ中" },
  { id:6, name:"大乱闘スマッシュブラザーズ SPECIAL", genre:"対戦アクション", year:2018, platform:"Nintendo Switch", status:"クリア済み" },
  { id:7, name:"ポケットモンスター スカーレット・バイオレット", genre:"RPG", year:2022, platform:"Nintendo Switch", status:"クリア済み" },
  { id:8, name:"スーパーマリオブラザーズ ワンダー", genre:"アクション", year:2023, platform:"Nintendo Switch", status:"未プレイ" },
  { id:9, name:"ファイナルファンタジーVII リバース", genre:"RPG", year:2024, platform:"PlayStation 5", status:"未プレイ" },
  { id:10, name:"フォートナイト", genre:"バトルロイヤル", year:2017, platform:"PC", status:"プレイ中" },
];

// 一覧（?status=プレイ状況 で絞り込める．クリア率も計算する）
app.get("/games", (req, res) => {
  const status = req.query.status;
  let list = [];
  let clear = 0;
  for( let i = 0; i < games.length; i++ ) {
    if( games[i].status == "クリア済み" ) clear += 1;
    if( status == undefined || games[i].status == status ) {
      list.push( {number: i, data: games[i]} );
    }
  }
  let rate = 0;
  if( games.length > 0 ) rate = Math.round( clear / games.length * 100 );
  res.render('games', {list: list, statuses: statuses, status: status, total: games.length, clear: clear, rate: rate} );
});

// 新規登録フォームの表示（/games/:number より前に書く）
app.get("/games/create", (req, res) => {
  res.redirect('/public/games_new.html');
});

// 詳細
app.get("/games/:number", (req, res) => {
  const number = Number( req.params.number );
  const detail = games[ number ];
  if( detail == undefined ) {
    showMessage( res, '指定されたゲームは見つかりません．', '/games' );
    return;
  }
  res.render('games_detail', {id: number, data: detail} );
});

// 新規登録の処理
app.post("/games", (req, res) => {
  if( !statuses.includes( req.body.status ) ) {
    showMessage( res, 'プレイ状況の値が正しくありません．', '/games' );
    return;
  }
  games.push( { id: nextId( games ), name: req.body.name, genre: req.body.genre,
    year: Number( req.body.year ), platform: req.body.platform, status: req.body.status } );
  console.log( games );
  res.redirect('/games');
});

// 編集フォームの表示
app.get("/games/edit/:number", (req, res) => {
  const number = Number( req.params.number );
  const detail = games[ number ];
  if( detail == undefined ) {
    showMessage( res, '指定されたゲームは見つかりません．', '/games' );
    return;
  }
  res.render('games_edit', {id: number, data: detail, statuses: statuses} );
});

// 更新の処理
app.post("/games/update/:number", (req, res) => {
  const number = Number( req.params.number );
  if( games[ number ] == undefined ) {
    showMessage( res, '指定されたゲームは見つかりません．', '/games' );
    return;
  }
  if( !statuses.includes( req.body.status ) ) {
    showMessage( res, 'プレイ状況の値が正しくありません．', '/games' );
    return;
  }
  games[ number ].name = req.body.name;
  games[ number ].genre = req.body.genre;
  games[ number ].year = Number( req.body.year );
  games[ number ].platform = req.body.platform;
  games[ number ].status = req.body.status;
  console.log( games );
  res.redirect('/games');
});

// 削除の確認画面の表示
app.get("/games/delete/:number", (req, res) => {
  const number = Number( req.params.number );
  const detail = games[ number ];
  if( detail == undefined ) {
    showMessage( res, '指定されたゲームは見つかりません．', '/games' );
    return;
  }
  res.render('games_delete', {id: number, data: detail} );
});

// 削除の処理
app.post("/games/delete/:number", (req, res) => {
  const number = Number( req.params.number );
  if( games[ number ] == undefined ) {
    showMessage( res, '指定されたゲームは見つかりません．', '/games' );
    return;
  }
  games.splice( number, 1 );
  console.log( games );
  res.redirect('/games');
});

app.listen(8080, () => console.log("Example app listening on port 8080!"));