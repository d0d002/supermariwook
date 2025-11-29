import type { GameState, TravelType } from "../../game/types";

type Props = {
  state: GameState;
  setState: React.Dispatch<React.SetStateAction<GameState>>;
};

export function BattleSelectScene({ state, setState }: Props) {
  const goBattle = (type: TravelType) => {
    const targetScene =
      type === "sea"
        ? "battleSea"
        : type === "mountain"
        ? "battleMountain"
        : "battleFortress";

    setState((prev) => ({
      ...prev,
      travelType: type,
      scene: targetScene
    }));
  };

  return (
    <>
      <div
        className="scene-background"
        style={{ backgroundImage: "url(./images/09_ch3_battle_select.png)" }}
      />
      <div className="scene-overlay">
        <div
          style={{
            background: "rgba(0,0,0,0.7)",
            color: "#fff",
            padding: "12px 18px",
            borderRadius: 18,
            maxWidth: 600,
            fontSize: 14,
            marginBottom: 10
          }}
        >
          <div style={{ marginBottom: 4, fontWeight: 600 }}>전장 선택</div>
          <div>
            도아와의 채팅과 사진, 카페에서의 기억을 떠올리며 마지막 전장을
            고른다.
          </div>
        </div>
        <div className="button-row">
          <button className="primary-button" onClick={() => goBattle("sea")}>
            바다 전장
          </button>
          <button
            className="primary-button"
            onClick={() => goBattle("mountain")}
          >
            산 전장
          </button>
          <button
            className="primary-button"
            onClick={() => goBattle("fortress")}
          >
            성벽 전장
          </button>
        </div>
        {state.travelType && (
          <div
            style={{
              marginTop: 8,
              fontSize: 13,
              color: "#fff",
              opacity: 0.9
            }}
          >
            * 추천: 지금까지의 단서를 보면{" "}
            {state.travelType === "sea"
              ? "바다"
              : state.travelType === "mountain"
              ? "산"
              : "성벽"}{" "}
            쪽이 조금 더 어울린다.
          </div>
        )}
      </div>
    </>
  );
}
