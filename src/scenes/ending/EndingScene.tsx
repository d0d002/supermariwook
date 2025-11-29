import type { GameState } from "../../game/types";

type Props = {
  state: GameState;
  setState: React.Dispatch<React.SetStateAction<GameState>>;
  reset: () => void;
};

export function EndingScene({ state, reset }: Props) {
  return (
    <>
      <div
        className="scene-background"
        style={{ backgroundImage: "url(./images/14_ending_sea_mokpo.png)" }}
      />
      <div className="scene-overlay">
        <div
          style={{
            background: "rgba(0,0,0,0.65)",
            color: "#fff",
            padding: "14px 18px",
            borderRadius: 18,
            maxWidth: 600,
            fontSize: 14,
            marginBottom: 12
          }}
        >
          <div style={{ marginBottom: 4, fontWeight: 600 }}>엔딩</div>
          <div>
            긴 여정 끝에 도아를 구했다. 이번 여행 타입은{" "}
            {state.travelType === "sea"
              ? "바다"
              : state.travelType === "mountain"
              ? "산"
              : state.travelType === "fortress"
              ? "성벽 야경"
              : "미정"}
            이었다.
          </div>
          <div style={{ marginTop: 6 }}>
            총 예상 여행 경비는{" "}
            {state.travelCost.toLocaleString("ko-KR", {
              maximumFractionDigits: 0
            })}
            원 정도. 그래도 이 정도면, 도아를 구한 값으로는 나쁘지 않다.
          </div>
        </div>
        <div className="button-row">
          <button className="primary-button" onClick={reset}>
            처음부터 다시 하기
          </button>
        </div>
      </div>
    </>
  );
}
