import type { GameState } from "../../game/types";

type Props = {
  state: GameState;
  setState: React.Dispatch<React.SetStateAction<GameState>>;
};

export function StartScene({ setState }: Props) {
  const handleNext = () => {
    setState((prev) => ({ ...prev, scene: "chatLog" }));
  };

  return (
    <>
      <div
        className="scene-background"
        style={{ backgroundImage: "url(./images/0_start.png)" }}
      />
      <div className="scene-overlay">
        <div
          style={{
            background: "rgba(0,0,0,0.6)",
            color: "#fff",
            padding: "16px 20px",
            borderRadius: 16,
            maxWidth: 640,
            fontSize: 14
          }}
        >
          <div style={{ marginBottom: 8, fontWeight: 600 }}>옥이의 방</div>
          <div>
            도아와 연락이 끊긴 지 꽤 지났다. 오늘따라 문득, 옥이는 도아의{" "}
            <b>채팅 기록</b>을 다시 열어보기로 한다.
          </div>
        </div>

        <div className="button-row">
          <button className="primary-button" onClick={handleNext}>
            채팅 기록 열어보기
          </button>
        </div>
      </div>
    </>
  );
}
