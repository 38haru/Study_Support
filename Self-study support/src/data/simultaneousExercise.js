// 練習問題は係数と右辺を正として管理し、表示と答えの検証に共用する。
export const exercise = {
  solution: { x: 3, y: 2 },
  correctChoice: "イ",
  choices: [
    { label: "ア", equations: [{ x: 1, y: 1, result: 1 }, { x: 2, y: -1, result: 8 }] },
    { label: "イ", equations: [{ x: 1, y: -1, result: 1 }, { x: 1, y: 2, result: 7 }] },
    { label: "ウ", equations: [{ x: 3, y: 1, result: 7 }, { x: -1, y: 1, result: -6 }] },
    { label: "エ", equations: [{ x: -2, y: -1, result: -4 }, { x: 1, y: -3, result: 9 }] },
  ],
};

// 係数の 1 を省略し、符号を整えた表示用の式を作る。
export function formatEquation({ x, y, result }) {
  const term = (coefficient, variable) => `${Math.abs(coefficient) === 1 ? "" : Math.abs(coefficient)}${variable}`;
  const terms = [];
  for (const [coefficient, variable] of [[x, "x"], [y, "y"]]) {
    if (coefficient === 0) continue;
    const sign = terms.length === 0 ? (coefficient < 0 ? "−" : "") : (coefficient < 0 ? " − " : " ＋ ");
    terms.push(`${sign}${term(coefficient, variable)}`);
  }
  return `${terms.join("") || "0"} ＝ ${result < 0 ? `−${Math.abs(result)}` : result}`;
}

