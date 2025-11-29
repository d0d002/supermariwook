import { useState } from "react";
import type { GameState, SceneId, TravelType } from "./game/types";
import { StartScene } from "./scenes/chapter0_start/StartScene";
import { ChatLogScene } from "./scenes/chapter1_clues/ChatLogScene";
import { HintPhotoScene } from "./scenes/chapter1_clues/HintPhotoScene";
import { TransportSelectScene } from "./scenes/chapter2_trip/TransportSelectScene";
import { RoadMinigameScene } from "./scenes/chapter2_trip/RoadMinigameScene";
import { CafeQuizScene } from "./scenes/chapter2_trip/CafeQuizScene";
import { VillainTextScene } from "./scenes/chapter3_battle/VillainTextScene";
import { BattleSelectScene } from "./scenes/chapter3_battle/BattleSelectScene";
import { BattleMountainScene } from "./scenes/chapter3_battle/BattleMountainScene";
import { BattleFortressScene } from "./scenes/chapter3_battle/BattleFortressScene";
import { BattleSeaScene } from "./scenes/chapter3_battle/BattleSeaScene";
import { EndingScene } from "./scenes/ending/EndingScene";

const initialState: GameState = {
  scene: "start",
  travelType: null,
  transport: null,
  travelCost: 0,
  affection: 50,
  clueScore: {
    sea: 0,
    mountain: 0,
    fortress: 0
  }
};

export default function App() {
  const [state, setState] = useState<GameState>(initialState);

  const resetGame = () => setState(initialState);

  const renderScene = (scene: SceneId) => {
    switch (scene) {
      case "start":
        return <StartScene state={state} setState={setState} />;
      case "chatLog":
        return <ChatLogScene state={state} setState={setState} />;
      case "hintPhoto":
        return <HintPhotoScene state={state} setState={setState} />;
      case "transportSelect":
        return <TransportSelectScene state={state} setState={setState} />;
      case "roadMinigame":
        return <RoadMinigameScene state={state} setState={setState} />;
      case "cafeQuiz":
        return <CafeQuizScene state={state} setState={setState} />;
      case "villainText":
        return <VillainTextScene state={state} setState={setState} />;
      case "battleSelect":
        return <BattleSelectScene state={state} setState={setState} />;
      case "battleMountain":
        return <BattleMountainScene state={state} setState={setState} />;
      case "battleFortress":
        return <BattleFortressScene state={state} setState={setState} />;
      case "battleSea":
        return <BattleSeaScene state={state} setState={setState} />;
      case "ending":
        return (
          <EndingScene state={state} setState={setState} reset={resetGame} />
        );
      default:
        return null;
    }
  };

  return (
    <div className="game-root">
      <div className="scene">
        {/* HUD (상단 표시줄) */}
        <div className="hud">
          {/* 여행 경비만 남기고, 위치 표시(travelTypeLabel) 부분은 삭제했습니다. */}
          <div className="hud-pill">
            💳 여행 경비:{" "}
            {state.travelCost.toLocaleString("ko-KR", {
              maximumFractionDigits: 0
            })}
            원
          </div>
        </div>

        {renderScene(state.scene)}
      </div>
    </div>
  );
}