import test from "node:test";
import assert from "node:assert/strict";
import { exercise } from "../src/data/simultaneousExercise.js";

test("連立方程式の練習問題には指定された解に合う選択肢が一つある", () => {
  const { x, y } = exercise.solution;
  for (const choice of exercise.choices) {
    assert.equal(choice.equations.length, 2, `${choice.label}には式が2つ必要です`);
  }

  const correct = exercise.choices.filter((choice) =>
    choice.equations.every((equation) =>
      equation.x * x + equation.y * y === equation.result,
    ),
  );

  assert.equal(correct.length, 1, `正解は1つ必要です（現在 ${correct.length} 個）`);
  assert.equal(correct[0].label, exercise.correctChoice, "想定した正解と計算結果が一致しません");
});

