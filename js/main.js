// サブスク管理アプリ：起動処理
//
// 段階0での役割は「JSが読み込まれて動いていること」と
// 「push した変更が GitHub Pages に反映されたこと」を画面上で確認できるようにすることだけ。
// 段階1以降で、storage.js（保存）・model.js（計算）・ui.js（描画）を import して
// 画面イベントとつなぐ役割をここに持たせる。

// ビルド表示ラベル。
// git の練習用：この文字列を書き換えて commit → push し、
// 数分後に公開ページのフッター表示が変わることを確認する。
// （GitHub Pages は反映に少し時間がかかるため、すぐ変わらなくても慌てなくてよい）
const BUILD_LABEL = "段階0：公開テスト v1_変更テスト";

/**
 * フッターにビルド表示ラベルを表示する。
 * 要素が見つからない場合は何もしない（HTML側の変更でIDが消えても、エラーで止まらないようにするため）。
 */
function showBuildLabel() {
  const el = document.getElementById("build-label");
  if (!el) return;
  // 文字列を表示するだけなので innerHTML ではなく textContent を使う。
  // 今後ユーザーが入力した値を表示するときも、この方針を守る（HTMLとして解釈させない＝XSS対策）。
  el.textContent = BUILD_LABEL;
}

// type="module" のスクリプトは HTML の解析が終わってから実行される（defer と同じ挙動）。
// そのため DOMContentLoaded を待たずに、直接要素を操作してよい。
showBuildLabel();
