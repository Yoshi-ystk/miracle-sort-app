import { useState } from "react";
import "../styles/miracleSort.css";

export default function MiracleSort() {
  // 状態管理
  const [array, setArray] = useState<number[]>([10, 9, 8, 7, 6, 5, 4, 3, 2, 1]);
  const [attempts, setAttempts] = useState<number>(0);
  const [prayer, setPrayer] =
    useState<string>("どうかこの配列をソートしてください");
  const [log, setLog] = useState<string[]>([]);
  const [status, setStatus] =
    useState<string>("祈りを捧げてソートを開始してください");

  // 祈りロジック
  function pray(prayerText: string, v: number[]): number[] {
    addLog(`祈り: "${prayerText}"`);

    // 祈りの内容をハッシュ化
    let hash = 0;
    for (let i = 0; i < prayerText.length; i++) {
      const char = prayerText.charCodeAt(i);
      hash = (hash << 5) - hash + char;
      hash = hash & hash; // 32bit整数に変換
    }

    const operation = Math.abs(hash) % 5;
    const intensity = (Math.abs(hash) % 3) + 1; // 操作の強度
    const newArray = [...v]; // 破壊的変数を避ける

    switch (operation) {
      case 0:
        // 完全シャッフル
        for (let i = 0; i < intensity * 2; i++) {
          const a = Math.floor(Math.random() * newArray.length);
          const b = Math.floor(Math.random() * newArray.length);
          [newArray[a], newArray[b]] = [newArray[b], newArray[a]];
        }
        addLog(" 信仰の力で配列をシャッフルしました...");
        break;

      case 1:
        // 隣接要素の交換（ソートに近づく可能性）
        for (let i = 0; i < intensity; i++) {
          const pos = Math.floor(Math.random() * (newArray.length - 1));
          if (newArray[pos] > newArray[pos + 1]) {
            [newArray[pos], newArray[pos + 1]] = [
              newArray[pos + 1],
              newArray[pos],
            ];
          }
        }
        addLog("信仰の力で配列を調整しました...");
        break;

      case 2:
        // 部分的な逆順（運次第でソートに近づく）
        const start = Math.floor(Math.random() * (newArray.length - intensity));
        const segment = newArray.slice(start, start + intensity);
        newArray.splice(start, intensity, ...segment.reverse());
        addLog("信仰の力で配列を反転しました...");
        break;

      case 3:
        // 要素の移動（ソートに近づく可能性）
        for (let i = 0; i < intensity; i++) {
          const from = Math.floor(Math.random() * newArray.length);
          const to = Math.floor(Math.random() * newArray.length);
          const element = newArray.splice(from, 1)[0];
          newArray.splice(to, 0, element);
        }
        addLog("信仰の力で要素を移動しました...");
        break;

      case 4:
        // 奇跡的な完全ソート（低確率だが、祈りの内容次第）
        const miracleChance = (Math.abs(hash) % 1000) / 100000; // 0.01% から 0.1% の範囲
        if (Math.random() < miracleChance) {
          newArray.sort((a, b) => a - b);
          addLog("奇跡が起きました！完全にソートされました！");
        } else {
          // 通常のシャッフル
          for (let i = newArray.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
          }
          addLog("信仰の力で配列をシャッフルしました...");
        }
        break;
    }

    return newArray;
  }

  // ヘルパー関数群
  function isSorted(arr: number[]): boolean {
    return arr.every((v, i, a) => i === 0 || a[i - 1] <= v);
  }

  function addLog(message: string): void {
    const item = new Date().toLocaleTimeString();
    setLog((prev) => [...prev, `${item} ${message}`]);
  }

  function handlePray() {
    if (isSorted(array)) {
      setStatus("既にソート済みです！新しい配列で始めましょう");
      resetArray();
      return;
    }

    const newAttempts = attempts + 1;
    const newArray = pray(prayer, array);

    setArray(newArray);
    setAttempts(newAttempts);

    if (isSorted(newArray)) {
      setStatus(`奇跡が起きました！ ${newAttempts}回の祈りでソート完了！`);
      addLog(
        `奇跡が起きました！ ${newAttempts}回の祈りでソート完了: [${newArray.join(
          ", "
        )}]`
      );
    } else {
      setStatus(`祈り ${newAttempts} 回目 - 信仰を続けましょう...`);
    }
  }

  function resetArray() {
    setArray([10, 9, 8, 7, 6, 5, 4, 3, 2, 1]);
    setAttempts(0);
    setLog([]);
    setStatus("新しい配列で祈りを始めましょう");
  }

  return (
    <div className="container">
      <h1>🙏 ミラクルソート 🙏</h1>
      <p
        style={{ textAlign: "center", fontSize: "1.1em", marginBottom: "30px" }}
      >
        信仰の力で配列をソートしましょう！
        <br />
        祈りの内容が結果に影響します...
      </p>

      <div className={`array-display ${isSorted(array) ? "miracle" : ""}`}>
        {isSorted(array)
          ? `🎉 奇跡！配列: [${array.join(", ")}] 🎉`
          : `配列: [${array.join(", ")}]`}
      </div>

      <div className="status">{status}</div>

      <input
        type="text"
        className="prayer-input"
        value={prayer}
        onChange={(e) => setPrayer(e.target.value)}
        placeholder="祈りの内容を入力してください..."
      />

      <button className="pray-button" onClick={handlePray}>
        🙏 祈りを捧げる 🙏
      </button>

      <div className="log">
        {log.map((line, idx) => (
          <div key={idx}>{line}</div>
        ))}
      </div>
    </div>
  );
}
