import type { GameState, TransportChoice } from "../../game/types";

type Props = {
  state: GameState;
  setState: React.Dispatch<React.SetStateAction<GameState>>;
};

export function TransportSelectScene({ setState }: Props) {
  const choose = (transport: TransportChoice, extraCost: number) => {
    setState((prev) => ({
      ...prev,
      transport,
      travelCost: prev.travelCost + extraCost,
      scene: "roadMinigame"
    }));
  };

  return (
    <>
      <div
        className="scene-background"
        style={{ backgroundImage: "url(./images/05_ch2_transport_select.png)" }}
      />
      <div className="scene-overlay">
        <div
          style={{
            background: "rgba(0,0,0,0.65)",
            color: "#fff",
            padding: "12px 18px",
            borderRadius: 18,
            maxWidth: 520
          }}
        >
          <div style={{ marginBottom: 4, fontWeight: 600 }}>이동 수단 선택</div>
          <div style={{ fontSize: 14 }}>
            도아를 찾으러 떠나기 위해 어떻게 이동할까? 선택에 따라 여행 경비가
            달라진다.
          </div>
        </div>
        <div className="button-row">
          <button
            className="primary-button"
            onClick={() => choose("sportsCar", 120000)}
          >
            🚗 빠른 스포츠카 (비쌈)
          </button>
          <button
            className="primary-button"
            onClick={() => choose("smallCar", 60000)}
          >
            🚙 작은 차 (무난)
          </button>
          <button
            className="primary-button"
            onClick={() => choose("bike", 10000)}
          >
            🚲 자전거 / 따릉이 느낌 (저렴)
          </button>
        </div>
      </div>
    </>
  );
}
