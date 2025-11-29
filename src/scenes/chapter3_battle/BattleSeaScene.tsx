import React, { useState, useEffect } from "react";
import type { GameState } from "../../game/types";

type Props = {
  state: GameState;
  setState: React.Dispatch<React.SetStateAction<GameState>>;
};

export function BattleSeaScene({ state, setState }: Props) {
  // --- 상태 관리 ---
  const [playerHp, setPlayerHp] = useState(100);
  const [villainHp, setVillainHp] = useState(100);
  const [turn, setTurn] = useState<"player" | "enemy" | "end">("player");
  const [battleLog, setBattleLog] = useState<string[]>(["거센 파도 앞, 진정한 결전이다!"]);
  
  // 애니메이션용 상태
  const [shake, setShake] = useState<"none" | "player" | "villain">("none");

  // 적 턴 자동 진행
  useEffect(() => {
    if (turn === "enemy") {
      const timer = setTimeout(() => {
        enemyAttack();
      }, 1500); // 1.5초 딜레이
      return () => clearTimeout(timer);
    }
  }, [turn]);

  const addLog = (text: string) => {
    setBattleLog((prev) => [text, ...prev].slice(0, 4));
  };

  // --- 플레이어 필승 공격 (데미지 30 ~ 45) ---
  const handlePlayerAttack = () => {
    if (turn !== "player") return;

    // 공격력이 매우 높음 (3~4방이면 끝남)
    const damage = Math.floor(Math.random() * 16) + 30; 
    const isCritical = Math.random() > 0.5; // 50% 확률로 크리티컬
    const finalDamage = isCritical ? Math.floor(damage * 1.5) : damage;

    // 타격 효과 (빌런 흔들림)
    setShake("villain");
    setTimeout(() => setShake("none"), 500);

    setVillainHp((prev) => {
      const next = prev - finalDamage;
      if (next <= 0) {
        addLog("🌊 파도와 함께 빌런을 날려버렸다!!");
        setTurn("end");
        return 0;
      }
      return next;
    });

    addLog(isCritical 
      ? `🔥 [크리티컬!] 욱이의 분노!! 빌런에게 ${finalDamage}의 치명타!` 
      : `⚔️ 욱이의 강력한 일격! 빌런에게 ${finalDamage}의 피해를 입혔다.`);
    setTurn("enemy");
  };

  const handlePlayerHeal = () => {
    if (turn !== "player") return;
    const healAmount = 40; // 회복량도 높음
    setPlayerHp((prev) => Math.min(100, prev + healAmount));
    addLog(`💚 바다의 기운으로 체력을 ${healAmount} 회복했다.`);
    setTurn("enemy");
  };

  // --- 빌런 약함 (데미지 5 ~ 10) ---
  const enemyAttack = () => {
    const damage = Math.floor(Math.random() * 6) + 5; 

    // 타격 효과 (플레이어 흔들림)
    setShake("player");
    setTimeout(() => setShake("none"), 500);

    setPlayerHp((prev) => {
      const next = prev - damage;
      if (next <= 0) {
        setTurn("end");
        return 0;
      }
      return next;
    });

    addLog(`💧 빌런이 반격했지만 파도 소리에 묻혔다. (-${damage})`);
    setTurn("player");
  };

  // 승리 후 엔딩으로 이동
  const handleWin = () => {
    setState((prev) => ({ ...prev, scene: "ending" }));
  };

  return (
    <>
      <div
        className="scene-background"
        style={{ backgroundImage: "url(./images/12_ch3_battle_sea.png)" }}
      />
      
      <div className="scene-overlay" style={{ justifyContent: "space-between", paddingBottom: 40 }}>
        
        {/* 1. 상단 HUD (체력바) */}
        <div style={{ width: "100%", maxWidth: 600, margin: "0 auto", display: "flex", gap: 20, justifyContent: "space-between" }}>
            {/* 플레이어 HP */}
            <div style={{ flex: 1 }}>
                <div style={{ color: "#fff", marginBottom: 4, fontWeight: "bold" }}>🦸 욱이 (HP {playerHp})</div>
                <div style={{ height: 12, background: "#555", borderRadius: 6, overflow: "hidden" }}>
                    <div style={{ 
                        width: `${playerHp}%`, 
                        height: "100%", 
                        background: playerHp > 30 ? "#4caf50" : "#f44336",
                        transition: "width 0.3s"
                    }} />
                </div>
            </div>

            {/* VS */}
            <div style={{ color: "#ffcc00", fontWeight: "bold", fontSize: 20 }}>VS</div>

            {/* 빌런 HP */}
            <div style={{ flex: 1, textAlign: "right" }}>
                <div style={{ color: "#fff", marginBottom: 4, fontWeight: "bold" }}>납치범 🦹 (HP {villainHp})</div>
                <div style={{ height: 12, background: "#555", borderRadius: 6, overflow: "hidden" }}>
                    <div style={{ 
                        width: `${villainHp}%`, 
                        height: "100%", 
                        background: "#ff9800",
                        float: "right",
                        transition: "width 0.3s"
                    }} />
                </div>
            </div>
        </div>

        {/* 2. 중앙 캐릭터 (이미지 에셋 적용) */}
        <div style={{ 
            flex: 1, 
            display: "flex", 
            alignItems: "flex-end", 
            justifyContent: "space-around", 
            width: "100%",
            paddingBottom: "40px"
        }}>
            {/* 욱이 이미지 */}
            <img 
                src="./images/sprite_wook_battle.png"
                alt="욱이"
                style={{
                    height: "220px",
                    objectFit: "contain",
                    transition: "transform 0.1s",
                    transform: shake === "player" ? "translateX(-10px) rotate(-5deg)" : "none",
                    filter: "drop-shadow(0 0 10px rgba(255,255,255,0.2))"
                }}
            />

            {/* 빌런 이미지 */}
            <img 
                src="./images/sprite_villain_battle.png"
                alt="빌런"
                style={{
                    height: "200px",
                    objectFit: "contain",
                    transition: "transform 0.1s",
                    transform: shake === "villain" ? "translateX(10px) rotate(5deg)" : "none",
                    filter: "drop-shadow(0 0 10px rgba(255,0,0,0.3))"
                }}
            />
        </div>

        {/* 3. 하단 컨트롤 패널 */}
        <div style={{ 
            background: "rgba(0, 0, 0, 0.8)", 
            padding: "20px", 
            borderRadius: "16px",
            border: "2px solid #555",
            width: "100%",
            maxWidth: 600,
            margin: "0 auto",
            display: "flex",
            flexDirection: "column",
            gap: 16
        }}>
            {/* 전투 로그 */}
            <div style={{ 
                height: "80px", 
                overflow: "hidden", 
                color: "#ddd", 
                fontSize: "14px", 
                lineHeight: "1.6",
                borderBottom: "1px solid #444",
                paddingBottom: "8px"
            }}>
                {battleLog.map((log, i) => (
                    <div key={i} style={{ opacity: i === 0 ? 1 : 0.6 }}>
                        {i === 0 ? "▶ " : ""}{log}
                    </div>
                ))}
            </div>

            {/* 버튼 영역 */}
            {playerHp > 0 && villainHp > 0 ? (
                <div style={{ display: "flex", gap: 10, justifyContent: "center" }}>
                    <button 
                        className="primary-button" 
                        onClick={handlePlayerAttack} 
                        disabled={turn !== "player"}
                        style={{ flex: 1, background: "#ff5252", color: "#fff", opacity: turn !== "player" ? 0.5 : 1 }}
                    >
                        ⚔️ 공격하기
                    </button>
                    <button 
                        className="primary-button" 
                        onClick={handlePlayerHeal} 
                        disabled={turn !== "player"}
                        style={{ flex: 1, background: "#4caf50", color: "#fff", opacity: turn !== "player" ? 0.5 : 1 }}
                    >
                        💊 회복하기
                    </button>
                </div>
            ) : (
                <div style={{ textAlign: "center" }}>
                    {villainHp <= 0 ? (
                        // 승리 시 엔딩으로 이동
                        <button 
                            className="primary-button" 
                            onClick={handleWin} 
                            style={{ 
                                background: "#ffd700", 
                                color: "#000", 
                                fontWeight: "bold",
                                padding: "12px 32px",
                                fontSize: "18px"
                            }}
                        >
                            🎉 승리! 도아 구출하러 가기
                        </button>
                    ) : (
                        <button className="primary-button" onClick={() => window.location.reload()}>
                            💀 패배... 다시 도전하기
                        </button>
                    )}
                </div>
            )}
        </div>

      </div>
    </>
  );
}