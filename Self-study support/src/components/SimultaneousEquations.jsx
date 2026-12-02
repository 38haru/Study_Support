import { exercise, formatEquation } from "../data/simultaneousExercise";
import "./SimultaneousEquations.css";

// ノートの文字はHTMLで表示するため、そのまま選択・コピー・編集できる。
// 位置と文字サイズは元の教材画像（1366×768）を基準にしている。
function Line({ x, y, size, children, as: Tag = "p" }) {
  return (
    <Tag
      className="equation-notebook-line"
      style={{ left: `${(x / 1366) * 100}%`, top: `${(y / 768) * 100}%`, fontSize: `${(size / 1366) * 100}cqw` }}
    >
      {children}
    </Tag>
  );
}

function Page({ number, children }) {
  return (
    <div className="equation-notebook-scroll">
      <article className="equation-notebook-page" aria-label={`${number}ページ`}>
        <div className="equation-notebook-binding" aria-hidden="true" />
        {children}
      </article>
    </div>
  );
}

function SimultaneousEquations() {
  return (
    <div className="equation-notebook" aria-label="連立方程式の教材">
      <Page number={1}>
        <Line as="h3" x={78} y={42} size={66}>準備</Line>
        <Line x={87} y={132} size={45}>ポイント</Line>
        <Line x={178} y={187} size={36}>2x＋y=15のように、２つの文字をふくむ一次方程式を</Line>
        <Line x={182} y={242} size={38}><span className="equation-notebook-red">二元一次方程式</span>という</Line>
        <Line x={116} y={334} size={39}>そして、</Line>
        <Line x={339} y={338} size={62}>｛ 2x ＋ y ＝ 15</Line>
        <Line x={375} y={438} size={62}>｛ x ＋ y ＝ 9</Line>
        <Line x={857} y={459} size={35}>みたいに</Line>
        <Line x={115} y={554} size={39}>二つの方程式を組にしたものを<span className="equation-notebook-red">連立方程式</span>といって、これを計</Line>
        <Line x={115} y={608} size={39}>算してでた、どちらにもあてはまる文字の組を<span className="equation-notebook-red">連立方程式の解</span></Line>
        <Line x={115} y={665} size={39}>っていうんだ！</Line>
      </Page>

      <Page number={2}>
        <Line as="h3" x={85} y={20} size={66}>連立方程式とは？</Line>
        <Line x={149} y={151} size={53}>A.文字「x」「y」の正体を見つけるゲーム</Line>
        <Line x={142} y={280} size={76}>｛ x ＋ y ＝ 3</Line>
        <Line x={142} y={400} size={76}>｛ x − y ＝ 1</Line>
        <div className="equation-notebook-bubble" aria-hidden="true" />
        <div className="equation-notebook-detective" aria-hidden="true" style={{ backgroundImage: `url("${import.meta.env.BASE_URL}materials/simultaneous-equations/page-2.png")` }} />
        <Line x={744} y={344} size={30}><span className="equation-notebook-red">x ＝ 2、y ＝ 1</span></Line>
        <Line x={821} y={385} size={32}>が正体のはず・・・</Line>
        <Line x={132} y={589} size={40}>連立方程式には２つの方程式があります。２つの方程式をも</Line>
        <Line x={138} y={643} size={40}>とに、２つの文字の正体を見つければ答えです。</Line>
      </Page>

      <Page number={3}>
        <Line as="h3" x={85} y={20} size={66}>連立方程式とは？</Line>
        <Line x={111} y={171} size={61}>｛ x ＋ y ＝ 3</Line>
        <Line x={111} y={263} size={61}>｛ x − y ＝ 1</Line>
        <Line x={503} y={250} size={43}>「x ＋ y ＝ 3」の式の組み合わせは、</Line>
        <Line x={510} y={327} size={42}>「0＋3」「3＋0」「1＋2」「2＋1」・・・</Line>
        <Line x={172} y={468} size={43}>Q.その中でも「x − y ＝ 1」の式の組み合わせに</Line>
        <Line x={176} y={531} size={43}>なるのはどれだろうか？</Line>
        <Line x={584} y={625} size={39}>ヒント：下の式に代入して考えてみよう！</Line>
      </Page>

      <Page number={4}>
        <Line as="h3" x={85} y={20} size={66}>連立方程式とは？</Line>
        <Line x={106} y={127} size={45}>Q.その中でも「x − y ＝ 1」の式の組み合わせに</Line>
        <Line x={109} y={192} size={45}>なるのはどれだろうか？</Line>
        <Line x={107} y={287} size={44}>代入して考えると、、、</Line>
        <Line x={118} y={407} size={40}>0 − 3 ＝ −3</Line>
        <Line x={470} y={407} size={40}>3 − 0 ＝ 3</Line>
        <Line x={795} y={407} size={40}>1 − 2 ＝ −1</Line>
        <Line x={1100} y={407} size={40}>2 − 1 ＝ 1</Line>
        <Line x={111} y={521} size={43}>このことから、</Line>
        <Line x={202} y={604} size={41}>「x ＋ y ＝ 3」と「x − y ＝ 1」の両方が成り立つのは、</Line>
        <Line x={190} y={669} size={43}><span className="equation-notebook-red">x ＝ 2、y ＝ 1</span>のとき</Line>
      </Page>

      <Page number={5}>
        <Line as="h3" x={92} y={43} size={61}>Q.練習</Line>
        <Line x={120} y={119} size={53}>ア〜エの中で、</Line>
        <Line x={142} y={194} size={54}>「x={exercise.solution.x}、y={exercise.solution.y}」が解となるものはどれか？</Line>
        {exercise.choices.map((choice, index) => {
          const [labelX, labelY, equationX, equationY] = [
            [181, 316, 269, 345], [699, 316, 795, 345],
            [180, 523, 244, 584], [711, 523, 790, 584],
          ][index];
          return (
            <div key={choice.label}>
              <Line x={labelX} y={labelY} size={50}>{choice.label}.</Line>
              {choice.equations.map((equation, equationIndex) => (
                <Line key={equationIndex} x={equationX} y={equationY + equationIndex * 77} size={48}>
                  ｛ {formatEquation(equation)}
                </Line>
              ))}
            </div>
          );
        })}
      </Page>
    </div>
  );
}

export default SimultaneousEquations;




