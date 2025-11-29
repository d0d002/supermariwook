import type { GameState } from "../../game/types";

type Props = {
  state: GameState;
  setState: React.Dispatch<React.SetStateAction<GameState>>;
};

export function VillainTextScene({ setState }: Props) {
  const handleNext = () => {
    setState((prev) => ({
      ...prev,
      scene: "battleSelect"
    }));
  };

  return (
    <>
      <div
        className="scene-background"
        style={{ backgroundImage: "url(./images/08_ch3_villain_text.png)" }}
      />
      <div className="scene-overlay">
        <div
          style={{
            background: "rgba(0,0,0,0.7)",
            color: "#fff",
            padding: "12px 18px",
            borderRadius: 18,
            maxWidth: 580,
            fontSize: 14
          }}
        >
          <div style={{ marginBottom: 4, fontWeight: 600 }}>의문의 문자</div>
          <div>
            &quot;도아를 묶어 두고 기름칠을 해놨다. 네가 이기면 공주를
            데려가고, 지면… 불꽃놀이를 보게 되겠지.&quot;
          </div>
        </div>
        <div className="button-row">
          <button className="primary-button" onClick={handleNext}>
            전장 선택하기 →
          </button>
        </div>
      </div>
    </>
  );
}
