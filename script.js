// 必要なDOM要素を取得
const lapsInput = document.getElementById('laps');
const timeResult = document.getElementById('time_result');
const saniwaExpResult = document.getElementById('saniwa_exp_result');
const captainExpResult = document.getElementById('captain_exp_result');

// --- 刀剣乱舞 周回ごとの固定値 (ユーザー指定) ---

// 1周あたりの所要時間（秒）: 3分58秒 = (3 * 60) + 58 = 238秒
const TIME_PER_LAP_SECONDS = 238; 

// 1周あたりの審神者経験値
const SANIWA_EXP_PER_LAP = 3800;

// 1周あたりの隊長獲得経験値
const CAPTAIN_EXP_PER_LAP = 23115;

/**
 * 周回回数に基づいて合計時間を「時:分:秒」形式に変換する関数
 * @param {number} totalSeconds - 合計秒数
 * @returns {string} フォーマットされた時間文字列
 */
function formatTime(totalSeconds) {
    if (totalSeconds < 0) return "エラー";
    
    // 時間、分、秒を計算
    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = Math.floor(totalSeconds % 60);
    
    return `${hours}時間 ${minutes}分 ${seconds}秒`;
}

/**
 * 計算を実行し、結果を画面に表示する関数
 */
function calculate() {
    // 周回回数を取得し、数値に変換
    let laps = parseInt(lapsInput.value);

    // 入力が無効な場合（NaNや負の数）は0として扱う
    if (isNaN(laps) || laps < 0) {
        laps = 0;
    }
    
    // 周回回数を入力フィールドに戻す（クリーンアップ）
    lapsInput.value = laps;

    // --- 1. 合計所要時間の計算 ---
    const totalSeconds = laps * TIME_PER_LAP_SECONDS;
    timeResult.textContent = formatTime(totalSeconds);

    // --- 2. 審神者経験値の計算 ---
    const totalSaniwaExp = laps * SANIWA_EXP_PER_LAP;
    //toLocaleString()で3桁区切りにフォーマット
    saniwaExpResult.textContent = totalSaniwaExp.toLocaleString() + " Exp";

    // --- 3. 隊長獲得経験値の計算 ---
    const totalCaptainExp = laps * CAPTAIN_EXP_PER_LAP;
    captainExpResult.textContent = totalCaptainExp.toLocaleString() + " Exp";
}

// --- イベントリスナーの設定 ---

// 周回回数の入力が変更されたら計算を実行
lapsInput.addEventListener('input', calculate);

// ページロード時に一度計算を実行し、初期値を表示
calculate();