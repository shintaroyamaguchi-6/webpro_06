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

// ==============================
// 時間割管理システム
// ==============================

const terms = ["前期", "後期"];
const days = ["月", "火", "水", "木", "金", "土"];
const periods = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
const lengths = [1, 2, 3, 4];
const campuses = ["新習志野", "津田沼"];

// start は始まりの時限，length は何コマ続くか（2なら start と start+1 の2コマ）
let timetable = [
  { id:1, term:"前期", day:"月", start:1, length:2, subject:"プログラミング言語 情工1年", room:"3212演習室", campus:"新習志野", credit:2 },
  { id:2, term:"前期", day:"月", start:3, length:2, subject:"英語理解基礎１ aクラス", room:"5206講義室", campus:"新習志野", credit:1 },
  { id:3, term:"前期", day:"月", start:6, length:2, subject:"言語と文化１ ドイツ語_情工", room:"5303講義室", campus:"新習志野", credit:2 },
  { id:4, term:"前期", day:"月", start:8, length:1, subject:"数学基礎 情工_cクラス", room:"7101講義室", campus:"新習志野", credit:2 },
  { id:5, term:"前期", day:"火", start:1, length:2, subject:"心理学", room:"5202講義室", campus:"新習志野", credit:2 },
  { id:6, term:"前期", day:"火", start:3, length:2, subject:"日本語表現法 情工_cクラス", room:"7206講義室", campus:"新習志野", credit:1 },
  { id:7, term:"前期", day:"火", start:6, length:4, subject:"アイディアソン 情工", room:"3212演習室", campus:"新習志野", credit:2 },
  { id:8, term:"前期", day:"水", start:1, length:2, subject:"論理回路 情工1年", room:"7103講義室", campus:"新習志野", credit:2 },
  { id:9, term:"前期", day:"水", start:3, length:2, subject:"英語表現基礎１ aクラス", room:"5206講義室", campus:"新習志野", credit:1 },
  { id:10, term:"前期", day:"水", start:6, length:2, subject:"フィジカルコンピューティング 情工", room:"3212演習室", campus:"新習志野", credit:2 },
  { id:11, term:"前期", day:"水", start:8, length:2, subject:"技術文章作成 情工", room:"3212演習室", campus:"新習志野", credit:2 },
  { id:12, term:"前期", day:"木", start:1, length:2, subject:"数理・データサイエンス・AI入門 情工", room:"3212演習室", campus:"新習志野", credit:1 },
  { id:13, term:"前期", day:"木", start:3, length:2, subject:"情報工学概論 情工", room:"3212演習室", campus:"新習志野", credit:2 },
  { id:14, term:"前期", day:"木", start:6, length:2, subject:"初年次教育 情工", room:"食堂棟3階講義室1", campus:"新習志野", credit:1 },
  { id:15, term:"前期", day:"金", start:2, length:3, subject:"数学基礎 情工_cクラス", room:"7101講義室", campus:"新習志野", credit:2 },
  { id:16, term:"前期", day:"金", start:6, length:3, subject:"電気回路 情工_b・cクラス", room:"8109講義室", campus:"新習志野", credit:2 },
  { id:17, term:"後期", day:"月", start:1, length:2, subject:"キャリアデザイン１ 情工", room:"12号館3階教室兼実習室1", campus:"新習志野", credit:1 },
  { id:18, term:"後期", day:"月", start:3, length:2, subject:"言語と文化２ ドイツ語_情工", room:"7202講義室", campus:"新習志野", credit:2 },
  { id:19, term:"後期", day:"月", start:6, length:2, subject:"英語理解基礎２ aクラス", room:"5207講義室", campus:"新習志野", credit:1 },
  { id:20, term:"後期", day:"火", start:1, length:2, subject:"データ通信 情工", room:"3212演習室", campus:"新習志野", credit:2 },
  { id:21, term:"後期", day:"火", start:6, length:2, subject:"データサイエンス 情工", room:"3212演習室", campus:"新習志野", credit:2 },
  { id:22, term:"後期", day:"水", start:5, length:4, subject:"アジャイルワーク１ 情工", room:"722演習室", campus:"津田沼", credit:2 },
  { id:23, term:"後期", day:"木", start:2, length:2, subject:"微分積分 情工_cクラス", room:"8209講義室", campus:"新習志野", credit:2 },
  { id:24, term:"後期", day:"木", start:5, length:2, subject:"英語表現基礎２ aクラス", room:"5204講義室", campus:"新習志野", credit:1 },
  { id:25, term:"後期", day:"木", start:7, length:2, subject:"歴史と人間", room:"5102講義室", campus:"新習志野", credit:2 },
  { id:26, term:"後期", day:"金", start:3, length:2, subject:"Webプログラミング 情工", room:"7104演習室", campus:"新習志野", credit:2 },
];

// 指定した学期の合計単位数を返す（同じ科目名は，何コマあっても1回だけ数える）
function totalCredit( term ) {
  let counted = [];
  let total = 0;
  for( let t of timetable ) {
    if( t.term == term && !counted.includes( t.subject ) ) {
      counted.push( t.subject );
      total += t.credit;
    }
  }
  return total;
}

// 一覧（?term=前期 または ?term=後期 で学期を切り替える．何も付けないときは後期）
app.get("/timetable", (req, res) => {
  let term = req.query.term;
  if( !terms.includes( term ) ) term = "後期";
  // 時間割表のマスごとに，そこに入る授業を集める（続けて入る授業は，そのコマ全部に入れる）
  let table = [];
  for( let p of periods ) {
    let row = [];
    for( let d of days ) {
      let cell = [];
      for( let i = 0; i < timetable.length; i++ ) {
        const t = timetable[i];
        if( t.term == term && t.day == d && t.start <= p && p <= t.start + t.length - 1 ) {
          cell.push( {number: i, data: t, first: (p == t.start)} );
        }
      }
      row.push( cell );
    }
    table.push( row );
  }
  // 下の一覧の表に出す授業（選んだ学期の分だけ）
  let list = [];
  for( let i = 0; i < timetable.length; i++ ) {
    if( timetable[i].term == term ) list.push( {number: i, data: timetable[i]} );
  }
  res.render('timetable', {term: term, terms: terms, days: days, periods: periods, table: table, list: list,
    total: totalCredit( term ), year: totalCredit("前期") + totalCredit("後期")} );
});

// 新規登録フォームの表示（/timetable/:number より前に書く）
app.get("/timetable/create", (req, res) => {
  res.redirect('/public/timetable_new.html');
});

// 詳細
app.get("/timetable/:number", (req, res) => {
  const number = Number( req.params.number );
  const detail = timetable[ number ];
  if( detail == undefined ) {
    showMessage( res, '指定された授業は見つかりません．', '/timetable' );
    return;
  }
  res.render('timetable_detail', {id: number, data: detail} );
});

// フォームから送られた値を調べて，正しくなければ理由を返す（正しければ undefined）
function checkClass( body ) {
  const start = Number( body.start );
  const length = Number( body.length );
  if( !terms.includes( body.term ) ) return '学期の値が正しくありません．';
  if( !days.includes( body.day ) ) return '曜日の値が正しくありません．';
  if( !periods.includes( start ) || !lengths.includes( length ) ) return '時限の値が正しくありません．';
  if( start + length - 1 > periods[ periods.length - 1 ] ) return '授業が' + periods[ periods.length - 1 ] + '限をこえています．';
  if( !campuses.includes( body.campus ) ) return 'キャンパスの値が正しくありません．';
  return undefined;
}

// 同じ学期・同じ曜日で時間が重なる授業があれば，その授業を返す（なければ undefined）
// except には，比べないデータの番号を入れる（編集のときに自分自身と比べないため）
function findSameTime( term, day, start, length, except ) {
  const end = start + length - 1;
  for( let i = 0; i < timetable.length; i++ ) {
    const t = timetable[i];
    const tEnd = t.start + t.length - 1;
    if( i != except && t.term == term && t.day == day && t.start <= end && start <= tEnd ) {
      return t;
    }
  }
  return undefined;
}

// 新規登録の処理
app.post("/timetable", (req, res) => {
  const error = checkClass( req.body );
  if( error != undefined ) {
    showMessage( res, error, '/timetable' );
    return;
  }
  const term = req.body.term;
  const day = req.body.day;
  const start = Number( req.body.start );
  const length = Number( req.body.length );
  const same = findSameTime( term, day, start, length, -1 );
  if( same != undefined ) {
    showMessage( res, term + 'の' + day + '曜日のその時間には，すでに「' + same.subject + '」が登録されています．', '/timetable' );
    return;
  }
  timetable.push( { id: nextId( timetable ), term: term, day: day, start: start, length: length,
    subject: req.body.subject, room: req.body.room, campus: req.body.campus, credit: Number( req.body.credit ) } );
  console.log( timetable );
  res.redirect('/timetable?term=' + term);
});

// 編集フォームの表示
app.get("/timetable/edit/:number", (req, res) => {
  const number = Number( req.params.number );
  const detail = timetable[ number ];
  if( detail == undefined ) {
    showMessage( res, '指定された授業は見つかりません．', '/timetable' );
    return;
  }
  res.render('timetable_edit', {id: number, data: detail, terms: terms, days: days, periods: periods, lengths: lengths, campuses: campuses} );
});

// 更新の処理
app.post("/timetable/update/:number", (req, res) => {
  const number = Number( req.params.number );
  if( timetable[ number ] == undefined ) {
    showMessage( res, '指定された授業は見つかりません．', '/timetable' );
    return;
  }
  const error = checkClass( req.body );
  if( error != undefined ) {
    showMessage( res, error, '/timetable' );
    return;
  }
  const term = req.body.term;
  const day = req.body.day;
  const start = Number( req.body.start );
  const length = Number( req.body.length );
  const same = findSameTime( term, day, start, length, number );
  if( same != undefined ) {
    showMessage( res, term + 'の' + day + '曜日のその時間には，すでに「' + same.subject + '」が登録されています．', '/timetable' );
    return;
  }
  timetable[ number ].term = term;
  timetable[ number ].day = day;
  timetable[ number ].start = start;
  timetable[ number ].length = length;
  timetable[ number ].subject = req.body.subject;
  timetable[ number ].room = req.body.room;
  timetable[ number ].campus = req.body.campus;
  timetable[ number ].credit = Number( req.body.credit );
  console.log( timetable );
  res.redirect('/timetable?term=' + term);
});

// 削除の確認画面の表示
app.get("/timetable/delete/:number", (req, res) => {
  const number = Number( req.params.number );
  const detail = timetable[ number ];
  if( detail == undefined ) {
    showMessage( res, '指定された授業は見つかりません．', '/timetable' );
    return;
  }
  res.render('timetable_delete', {id: number, data: detail} );
});

// 削除の処理
app.post("/timetable/delete/:number", (req, res) => {
  const number = Number( req.params.number );
  if( timetable[ number ] == undefined ) {
    showMessage( res, '指定された授業は見つかりません．', '/timetable' );
    return;
  }
  const term = timetable[ number ].term;
  timetable.splice( number, 1 );
  console.log( timetable );
  res.redirect('/timetable?term=' + term);
});

// ==============================
// トップページ
// ==============================

app.get("/", (req, res) => {
  res.render('index', {timetableCount: timetable.length, artistsCount: artists.length, gamesCount: games.length} );
});

app.listen(8080, () => console.log("Example app listening on port 8080!"));