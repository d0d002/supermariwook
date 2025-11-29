import { useEffect, useRef, useState } from "react";
import type { GameState } from "../../game/types";

type Props = {
  state: GameState;
  setState: React.Dispatch<React.SetStateAction<GameState>>;
};

// --- 게임 설정 상수 ---
const GAME_DURATION = 20; // 게임 시간 (초)
const SPAWN_RATE = 60; // 장애물 생성 주기
const ROAD_LEFT_LIMIT = 10;
const ROAD_RIGHT_LIMIT = 90;

interface Obstacle {
  id: number;
  x: number;
  y: number;
  type: number; // 0: 돌, 1: 공사콘
}

export function RoadMinigameScene({ state, setState }: Props) {
  // 게임 상태
  const [timeLeft, setTimeLeft] = useState(GAME_DURATION);
  const [isGameOver, setIsGameOver] = useState(false); // 사고 발생 여부
  const [isGameClear, setIsGameClear] = useState(false); // 완주 여부
  const [playerX, setPlayerX] = useState(50);

  const playerXRef = useRef(50);
  const obstaclesRef = useRef<Obstacle[]>([]);
  const requestRef = useRef<number>();
  const frameCountRef = useRef(0);
  const isGameOverRef = useRef(false);
  const isGameClearRef = useRef(false);
  const keysPressed = useRef<{ [key: string]: boolean }>({});

  // 1. 키보드 이벤트
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      keysPressed.current[e.key] = true;
    };
    const handleKeyUp = (e: KeyboardEvent) => {
      keysPressed.current[e.key] = false;
    };
    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("keyup", handleKeyUp);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("keyup", handleKeyUp);
    };
  }, []);

  // 2. 게임 루프
  useEffect(() => {
    const startTime = Date.now();

    const animate = () => {
      if (isGameOverRef.current || isGameClearRef.current) return;

      const now = Date.now();
      const elapsed = (now - startTime) / 1000;
      const remain = Math.max(0, GAME_DURATION - elapsed);
      setTimeLeft(remain);

      if (remain <= 0) {
        handleGameClear();
        return;
      }

      // 플레이어 이동
      if (keysPressed.current["ArrowLeft"]) {
        playerXRef.current = Math.max(ROAD_LEFT_LIMIT, playerXRef.current - 0.7);
      }
      if (keysPressed.current["ArrowRight"]) {
        playerXRef.current = Math.min(ROAD_RIGHT_LIMIT, playerXRef.current + 0.7);
      }

      // 장애물 생성
      frameCountRef.current++;
      if (frameCountRef.current % SPAWN_RATE === 0) {
        const randomX = ROAD_LEFT_LIMIT + Math.random() * (ROAD_RIGHT_LIMIT - ROAD_LEFT_LIMIT);
        obstaclesRef.current.push({
          id: Date.now(),
          x: randomX,
          y: -10,
          type: Math.floor(Math.random() * 3),
        });
      }

      // 장애물 이동 및 충돌 체크
      obstaclesRef.current.forEach((obs) => {
        obs.y += 1.2;

        const playerY = 80;
        // 이모지 크기에 맞춰 충돌 박스 조정 (약간 여유 있게)
        const hitBoxX = 5; 
        const hitBoxY = 5; 

        if (
          obs.y > playerY - hitBoxY &&
          obs.y < playerY + hitBoxY &&
          Math.abs(obs.x - playerXRef.current) < hitBoxX
        ) {
          handleCrash(); // 충돌 발생!
        }
      });

      obstaclesRef.current = obstaclesRef.current.filter((obs) => obs.y < 110);
      setPlayerX(playerXRef.current);
      requestRef.current = requestAnimationFrame(animate);
    };

    requestRef.current = requestAnimationFrame(animate);
    return () => {
      if (requestRef.current) cancelAnimationFrame(requestRef.current);
    };
  }, []);

  // 사고 났을 때 (게임 오버 -> 페널티 화면)
  const handleCrash = () => {
    isGameOverRef.current = true;
    setIsGameOver(true);
  };

  // 시간 내 완주 했을 때
  const handleGameClear = () => {
    isGameClearRef.current = true;
    setIsGameClear(true);
  };

  // 사고 후 '수리비 내고 이동' 버튼 클릭 시
  const handleCrashNext = () => {
    setState((prev) => ({
      ...prev,
      travelCost: prev.travelCost + 50000, // 수리비 5만원 추가
      scene: "cafeQuiz", // 다음 씬으로 강제 이동
    }));
  };

  // 완주 후 '다음' 버튼 클릭 시
  const handleSuccessNext = () => {
    setState((prev) => ({
      ...prev,
      scene: "cafeQuiz",
    }));
  };

  return (
    <>
      <div
        className="scene-background"
        style={{ backgroundImage: "url('./images/06_ch2_road_minigame.png')" }}
      />
      
      <div className="scene-overlay" style={{ justifyContent: "flex-start" }}>
        {/* HUD */}
        <div style={{ 
            display: "flex", 
            justifyContent: "space-between", 
            width: "100%", 
            color: "#fff", 
            fontWeight: "bold",
            textShadow: "0 2px 4px rgba(0,0,0,0.8)"
        }}>
           <div>남은 시간: {timeLeft.toFixed(1)}초</div>
           <div>목적지까지 {Math.floor((1 - timeLeft / GAME_DURATION) * 100)}%</div>
        </div>

        {/* 도로 및 오브젝트 */}
        <div style={{ position: "absolute", inset: 0, overflow: "hidden", pointerEvents: "none" }}>
            
            {/* 플레이어 차 (이모지 🚗) */}
            <div
                style={{
                    position: "absolute",
                    left: `${playerX}%`,
                    top: "80%",
                    transform: "translateX(-50%)",
                    width: "60px", 
                    height: "60px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "45px", 
                    zIndex: 10,
                    transition: "left 0.1s linear",
                    filter: "drop-shadow(0 5px 5px rgba(0,0,0,0.4))"
                }}
            >
                🚗
            </div>

            {/* 장애물 */}
            {obstaclesRef.current.map((obs) => (
                <div
                    key={obs.id}
                    style={{
                        position: "absolute",
                        left: `${obs.x}%`,
                        top: `${obs.y}%`,
                        transform: "translateX(-50%)",
                        width: "60px",
                        height: "60px",
                        backgroundColor: obs.type === 0 ? "#8B4513" : "#FF4500",
                        borderRadius: obs.type === 0 ? "50%" : "4px",
                        border: "2px solid #fff",
                        boxShadow: "0 4px 10px rgba(0,0,0,0.5)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontSize: "24px"
                    }}
                >
                    {obs.type === 0 ? "🪨" : "🚧"}
                </div>
            ))}
        </div>

        {/* 충돌(사고) 화면 */}
        {isGameOver && (
            <div style={{
                position: "absolute",
                inset: 0,
                background: "rgba(0,0,0,0.85)", 
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                color: "#ff6b6b",
                zIndex: 20,
                pointerEvents: "auto",
                textAlign: "center",
                padding: "0 20px"
            }}>
                <h1 style={{ fontSize: 48, margin: 0, marginBottom: 16 }}>💥 쾅! 💥</h1>
                <p style={{ color: "#fff", fontSize: 18, lineHeight: 1.6, marginBottom: 8 }}>
                    사고로 수리비 <b style={{color: "#ffcc00"}}>50,000원</b>이 발생했습니다.<br/>
                    "으악! 내 차..."
                </p>
                <p style={{ color: "#ccc", fontSize: 14, marginBottom: 32 }}>
                    놀란 가슴을 진정시키기 위해,<br/>일단 카페에서 쉬어가기로 합니다.
                </p>
                <button className="primary-button" onClick={handleCrashNext}>
                    💸 수리비 내고 카페로 이동 😭
                </button>
            </div>
        )}

        {/* 클리어 화면 */}
        {isGameClear && (
            <div style={{
                position: "absolute",
                inset: 0,
                background: "rgba(0,0,0,0.7)",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                color: "#44ff44",
                zIndex: 20,
                pointerEvents: "auto"
            }}>
                <h1 style={{ fontSize: 48, margin: 0 }}>도착! 🏁</h1>
                <p style={{ color: "#fff", marginBottom: 24 }}>안전하게 카페 근처에 도착했습니다.</p>
                <button className="primary-button" onClick={handleSuccessNext}>
                    카페로 들어가기 →
                </button>
            </div>
        )}
      </div>

      {!isGameOver && !isGameClear && (
          <div style={{
              position: "absolute", 
              bottom: 20, 
              left: "50%", 
              transform: "translateX(-50%)",
              color: "rgba(255,255,255,0.7)",
              fontSize: 14,
              background: "rgba(0,0,0,0.5)",
              padding: "4px 12px",
              borderRadius: 20
          }}>
              ⬅️ ➡️ 키보드 방향키로 피하세요!
          </div>
      )}
    </>
  );
}