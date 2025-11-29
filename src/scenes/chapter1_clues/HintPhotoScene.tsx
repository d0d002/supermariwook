import type { GameState, TravelType } from "../../game/types";

type Props = {
  state: GameState;
  setState: React.Dispatch<React.SetStateAction<GameState>>;
};

export function HintPhotoScene({ setState }: Props) {
  const handleChoose = (type: TravelType) => {
    setState((prev) => ({
      ...prev,
      travelType: type,
      scene: "transportSelect"
    }));
  };

  return (
    <>
      <div
        className="scene-background"
        style={{ backgroundImage: "url(./images/04_ch1_hint_photo_full.png)" }}
      />
      <div className="scene-overlay">
        <div
          style={{
            background: "rgba(0,0,0,0.6)",
            color: "#fff",
            padding: "14px 18px",
            borderRadius: 16,
            maxWidth: 540,
            fontSize: 14,
            marginBottom: 12
          }}
        >
          누군가 보낸 여행 사진 한 장. 이 사진만 봐도 도아가 좋아할 여행
          타입이 살짝 보이는 것 같다.
        </div>
        <div className="button-row">
          <button
            className="secondary-button"
            onClick={() => handleChoose("sea")}
          >
            바다 보러 가는 여행 같아 🌊
          </button>
          <button
            className="secondary-button"
            onClick={() => handleChoose("mountain")}
          >
            숲·산책이 끌려 🌲
          </button>
          <button
            className="secondary-button"
            onClick={() => handleChoose("fortress")}
          >
            성벽 야경이 포인트야 ✨
          </button>
        </div>
      </div>
    </>
  );
}
