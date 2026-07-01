// ボタンと結果表示エリアのHTML要素を取得する
const fortuneBtn = document.getElementById('fortune-btn');
const resultDiv = document.getElementById('result');

// おみくじの結果リストを配列で定義する
const fortunes = [
    '✨ 大吉 ✨\n最高の一日になります！',
    '🎉 吉 🎉\n良いことが起きるかも！',
    '😊 中吉 😊\nなかなかの運気です。',
    '👍 小吉 👍\n穏やかに過ごせます。',
    '☕ 末吉 ☕\n焦らずいきましょう。',
    '☔ 凶 ☔\n落とし物に注意して！'
];

// ボタンがクリックされた時の処理
fortuneBtn.addEventListener('click', () => {
    // 演出として一度文字を消す
    resultDiv.textContent = 'シャカシャカ...';
    
    // ボタンを連打できないように一時的に無効化
    fortuneBtn.disabled = true;

    // 0.5秒後に結果を表示する
    setTimeout(() => {
        // 配列の中からランダムに1つ選ぶ（0から配列の長さ未満の整数）
        const randomIndex = Math.floor(Math.random() * fortunes.length);
        
        // 画面に結果を表示する
        resultDiv.innerText = fortunes[randomIndex];
        
        // ボタンを再び使えるようにする
        fortuneBtn.disabled = false;
    }, 500);
});
