import { useEffect, useState, useRef } from "react";
import type { GameState } from "../../game/types";

type Props = {
  state: GameState;
  setState: React.Dispatch<React.SetStateAction<GameState>>;
};

// 음료 데이터 (가격표는 UI에 노출하지 않음)
const DRINKS = [
  { label: "토피넛 라떼", cost: 20000, isCorrect: false },
  { label: "핫초코", cost: 20000, isCorrect: false },
  { label: "글루바인 로제", cost: -10000, isCorrect: true }, // 정답: 할인 효과
  { label: "샹그리아", cost: 30000, isCorrect: false },
  { label: "띤또데브라노", cost: 40000, isCorrect: false },
];

const TIME_PENALTY_PER_SEC = 5000; // 1초당 5,000원 추가 비용

export function CafeQuizScene({ setState }: Props) {
  // 게임 상태
  const [phase, setPhase] = useState<"quiz" | "result">("quiz");
  const [seconds, setSeconds] = useState(0); // 경과 시간
  const [resultMessage, setResultMessage] = useState("");
  const [costChange, setCostChange] = useState(0);

  // 타이머 (퀴즈 단계일 때만 작동)
  useEffect(() => {
    if (phase !== "quiz") return;

    const timer = setInterval(() => {
      setSeconds((prev) => prev + 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [phase]);

  const handleSelect = (drink: typeof DRINKS[0]) => {
    // 1. 시간 비용 계산 (고민한 시간 * 5000원)
    const timeCost = seconds * TIME_PENALTY_PER_SEC;
    
    // 2. 음료 비용 (정답이면 -10000원 할인, 오답이면 양수 비용)
    const drinkCost = drink.cost;
    
    // 3. 총 변동 금액
    const totalChange = timeCost + drinkCost;

    setCostChange(totalChange);
    setPhase("result");

    // 4. 경비 업데이트
    setState((prev) => ({
      ...prev,
      travelCost: prev.travelCost + totalChange,
      // 정답일 경우 애정도 보너스도 살짝 추가
      affection: drink.isCorrect ? prev.affection + 10 : prev.affection,
    }));

    // 5. 결과 멘트 설정
    if (drink.isCorrect) {
      setResultMessage(
        `"그래, 그 아이가 좋아하는 거 맞네.\n자, 이건 내가 쏜다. 여행길에 도움이 될 거야."`
      );
    } else {
      setResultMessage(
        `"음? 그건 도아가 별로 안 좋아했던 것 같은데...\n뭐, 주문했으니 돈은 받겠네."`
      );
    }
  };

  const handleNext = () => {
    setState((prev) => ({
      ...prev,
      scene: "villainText",
    }));
  };

  return (
    <>
      <div
        className="scene-background"
        style={{ backgroundImage: "url(./images/07_ch2_cafe_quiz.png)" }}
      />
      
      {/* 화면 전체 오버레이 */}
      <div className="scene-overlay">
        
        {/* 상단 HUD 대용 (현재 고민 비용 표시 - 선택사항, 긴장감 유발용) */}
        {phase === "quiz" && (
          <div style={{
            position: "absolute",
            top: 20,
            left: "50%",
            transform: "translateX(-50%)",
            background: "rgba(0,0,0,0.6)",
            color: "#ff6b6b",
            padding: "8px 16px",
            borderRadius: 20,
            fontSize: 14,
            fontWeight: "bold",
            display: "flex",
            gap: 8,
            alignItems: "center"
          }}>
            <span>⏳ 고민 시간: {seconds}초</span>
            <span>(💸 +{(seconds * 5000).toLocaleString()}원 증가 중!)</span>
          </div>
        )}

        {/* 하단 대화창 및 선택지 영역 */}
        <div style={{
           marginTop: "auto", // 하단 정렬
           display: "flex",
           flexDirection: "column",
           gap: 16,
           width: "100%",
           maxWidth: 800,
           alignSelf: "center"
        }}>
          
          {/* 아줌마 대사창 */}
          <div style={{
            background: "rgba(255, 248, 220, 0.95)", // 따뜻한 느낌의 미색 배경
            color: "#4a3b32", // 짙은 갈색 텍스트
            padding: "24px 32px",
            borderRadius: "16px",
            border: "4px solid #8b5a2b", // 나무색 테두리
            boxShadow: "0 10px 20px rgba(0,0,0,0.5)",
            position: "relative",
            minHeight: "120px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center"
          }}>
            {/* 이름표 */}
            <div style={{
              position: "absolute",
              top: -16,
              left: 24,
              background: "#8b5a2b",
              color: "#fff",
              padding: "4px 16px",
              borderRadius: "8px",
              fontWeight: "bold",
              fontSize: "14px"
            }}>
              카페 사장님
            </div>

            {/* 대사 내용 */}
            <div style={{ 
              fontSize: "18px", 
              lineHeight: "1.6", 
              whiteSpace: "pre-wrap", 
              fontWeight: 500 
            }}>
              {phase === "quiz" 
                ? `"자네 왔구만. 도아가 겨울이 되면 좋아하는 음료는 무엇인가?\n그걸로 주겠네."` 
                : resultMessage
              }
            </div>

             {/* 결과 화면에서 비용 변동 알림 */}
             {phase === "result" && (
              <div style={{ 
                marginTop: 12, 
                fontSize: 14, 
                color: costChange <= 0 ? "#228B22" : "#B22222", // 이득이면 초록, 손해면 빨강
                fontWeight: "bold" 
              }}>
                {costChange <= 0 
                  ? `✨ 아줌마의 호의로 경비가 ${Math.abs(costChange).toLocaleString()}원 절약되었습니다!`
                  : `💸 고민 비용 포함 총 ${costChange.toLocaleString()}원이 경비에 추가되었습니다.`
                }
              </div>
            )}
          </div>

          {/* 선택지 버튼들 (퀴즈 단계일 때만 표시) */}
          {phase === "quiz" && (
            <div style={{
              display: "flex",
              flexWrap: "wrap",
              justifyContent: "center",
              gap: 12,
            }}>
              {DRINKS.map((drink) => (
                <button
                  key={drink.label}
                  onClick={() => handleSelect(drink)}
                  className="primary-button"
                  style={{
                    background: "#fff",
                    color: "#333",
                    border: "2px solid #8b5a2b",
                    padding: "14px 24px",
                    fontSize: "16px",
                    fontWeight: "bold",
                    flex: "1 1 30%", // 버튼 너비 자동 조절
                    minWidth: "140px",
                    boxShadow: "0 4px 0 #6d4621", // 입체감 있는 버튼
                    transition: "transform 0.1s, box-shadow 0.1s"
                  }}
                  // 클릭 효과 (active 시 눌리는 느낌)
                  onMouseDown={(e) => {
                    e.currentTarget.style.transform = "translateY(4px)";
                    e.currentTarget.style.boxShadow = "none";
                  }}
                  onMouseUp={(e) => {
                    e.currentTarget.style.transform = "translateY(0)";
                    e.currentTarget.style.boxShadow = "0 4px 0 #6d4621";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = "translateY(0)";
                    e.currentTarget.style.boxShadow = "0 4px 0 #6d4621";
                  }}
                >
                  {drink.label}
                </button>
              ))}
            </div>
          )}

          {/* 다음 버튼 (결과 단계일 때만 표시) */}
          {phase === "result" && (
            <div style={{ display: "flex", justifyContent: "flex-end" }}>
              <button 
                className="primary-button" 
                onClick={handleNext}
                style={{
                    background: "#ffcc00",
                    color: "#000",
                    border: "none",
                    padding: "16px 32px",
                    fontSize: "18px",
                    fontWeight: "bold"
                }}
              >
                가게 나가기 ▶
              </button>
            </div>
          )}

        </div>
      </div>
    </>
  );
}