# サブスク管理

サブスク・定期支払いの更新日と合計額を管理する、個人用の静的 Web アプリです。
データはブラウザの localStorage にだけ保存し、サーバーには送りません。

## 構成

- vanilla JS（ES モジュール）、ビルドなし
- GitHub Pages（main ブランチのルートから公開）

```
index.html
css/style.css
js/main.js      起動と画面イベントの接続
js/model.js     更新日計算・合計（画面に依存しない純粋な関数）※段階2
js/storage.js   localStorage と JSON 入出力 ※段階1・4
js/ui.js        描画 ※段階1
```

## 手元での確認方法

ES モジュールは `index.html` をダブルクリック（file://）で開くと動きません。
次のどちらかでローカルサーバーを立てて開きます。

- VS Code の拡張機能「Live Server」で `index.html` を開く
- Python がある場合：このフォルダで `python -m http.server 8000` を実行し、http://localhost:8000 を開く

## 開発の段階

| 段階 | ブランチ | 内容 |
|---|---|---|
| 0 | main | 空ページを公開する |
| 1 | feature/list | 登録と一覧 |
| 2 | feature/renewal | 更新日の計算と合計 |
| 3 | feature/edit | 編集・削除・解約 |
| 4 | feature/backup | JSON の書き出しと読み込み |
