// htmlの部品を取得する
const countElement = document.getElementById("count");
const increaseBtn  = document.getElementById("increaseBtn");
const decreaseBtn = document.getElementById("decreaseBtn");
const resetBtn = document.getElementById("resetBtn");

// ブラウザに保存されているデータを読み込む(なければ0にする)
let count = Number(localStorage.getItem("savedCount")) || 0;

// 長押し用タイマーの変数を追加
let intervalId = null;

// 画面が読み込まれた時に最初の表示と見た目を更新
updateDisplay();

// 長押し(連続実行)の共通処理
function startAutoAction(action) {
    action();
    stopAutoAction();

    intervalId = setInterval(() => {
        action();
    }, 100);
}

// タイマーを止める関数
function stopAutoAction() {
    if(intervalId) {
        clearInterval(intervalId);
        intervalId = null;
    }
}

// -- 1. 各ボタンの処理（アクション）を定義 --

// +1ボタンの処理
const increaseAction = () => {
    count++;
    updateDisplay();
};

// -1ボタンの処理
const decreaseAction = () => {
    count--;
    updateDisplay();
};

// リセットボタンの処理（⭕ これが抜けていました！）
const resetAction = () => {
    count = 0;
    updateDisplay();
};

// -- 2. 各ボタンにイベントを設定 --

// +1ボタン
increaseBtn.addEventListener("mousedown", () => startAutoAction(increaseAction));
increaseBtn.addEventListener("touchstart", (e) => {
    e.preventDefault();
    startAutoAction(increaseAction);
});

// -1ボタン（⭕ 重複していた+1の設定を消し、decreaをdecreaseActionに修正）
decreaseBtn.addEventListener("mousedown", () => startAutoAction(decreaseAction));
decreaseBtn.addEventListener("touchstart", (e) => {
    e.preventDefault();
    startAutoAction(decreaseAction);
});

// リセットボタン（⭕ 追加！）
resetBtn.addEventListener("mousedown", () => startAutoAction(resetAction));
resetBtn.addEventListener("touchstart", (e) => {
    e.preventDefault();
    startAutoAction(resetAction);
});

// ボタンからマウスが離れた時・カーソルが外れた時に連続実行をストップする
["mouseup", "mouseleave", "touchend", "touchcancel"].forEach((eventType) => {
    window.addEventListener(eventType, stopAutoAction);
});

// -- 画面の更新兼データ保存用関数 --
function updateDisplay() {
    countElement.textContent = count;

    if (count < 0) {
        countElement.style.color = "red";
    } else {
        countElement.style.color = "black";
    }

    localStorage.setItem("savedCount", count);
}
