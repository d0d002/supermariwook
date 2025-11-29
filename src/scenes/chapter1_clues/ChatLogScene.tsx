import { useEffect, useState } from "react";
import type { GameState, TravelType } from "../../game/types";

type Props = {
  state: GameState;
  setState: React.Dispatch<React.SetStateAction<GameState>>;
};

type TravelTag = TravelType | null;

type ChatMessage = {
  id: number;
  text: string;
  tag: TravelTag; // sea / mountain / fortress / null
};

const MESSAGES: ChatMessage[] = [
  { id: 1, text: "바다 보러 가고 싶다 🌊", tag: "sea" },
  { id: 2, text: "요즘 숲길 걷는 영상만 본다 🌲", tag: "mountain" },
  {
    id: 3,
    text: "수원 화성 밤에 한 번 가볼까? 불 들어오는 성벽 너무 예쁠 듯 ✨",
    tag: "fortress"
  },
  { id: 4, text: "물멍 3시간 때리고 싶다..", tag: "sea" },
  { id: 5, text: "오늘 회사 너무 힘들다…", tag: null }
];

const LIMIT_SECONDS = 15;

function decideTravelType(scores: {
  sea: number;
  mountain: number;
  fortress: number;
}): TravelType {
  const entries: [TravelType, number][] = [
    ["sea", scores.sea],
    ["mountain", scores.mountain],
    ["fortress", scores.fortress]
  ];
  entries.sort((a, b) => b[1] - a[1]);
  return entries[0][0];
}

export function ChatLogScene({ state, setState }: Props) {
  const [scores, setScores] = useState(state.clueScore);
  const [selectedIds, setSelectedIds] = useState<number[]>([]);
  const [timeLeft, setTimeLeft] = useState(LIMIT_SECONDS);
  const [finished, setFinished] = useState(false);

  // 타이머
  useEffect(() => {
    if (finished) return;
    if (timeLeft <= 0) return;

    const id = window.setInterval(() => {
      setTimeLeft((prev) => (prev <= 1 ? 0 : prev - 1));
    }, 1000);

    return () => window.clearInterval(id);
  }, [timeLeft, finished]);

  // 시간이 다 되면 자동으로 다음 힌트로
  useEffect(() => {
    if (!finished && timeLeft === 0) {
      handleFinish();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [timeLeft]);

  const handleClickMessage = (message: ChatMessage) => {
    if (finished) return;
    if (selectedIds.includes(message.id)) return;

    setSelectedIds((prev) => [...prev, message.id]);

    if (message.tag) {
      setScores((prev) => ({
        ...prev,
        [message.tag as TravelType]: prev[message.tag as TravelType] + 2
      }));
    }
  };

  const handleFinish = () => {
    setFinished(true);

    const nextTravelType = decideTravelType(scores);

    setState((prev) => ({
      ...prev,
      clueScore: scores,
      travelType: nextTravelType,
      scene: "hintPhoto"
    }));
  };

  const handleSkip = () => {
    if (!finished) {
      handleFinish();
    }
  };

  return (
    <>
      <div
        className="scene-background"
        style={{ backgroundImage: "url(./images/02_ch1_chat_log.png)" }}
      />
      <div className="chatlog-overlay">
        <div className="chatlog-description">
          도아와의 채팅 기록을 훑어보며 <b>여행 관련 메시지</b>를 찾아보자.
        </div>

        <div className="chatlog-message-list">
          {MESSAGES.map((message) => {
            const isTravel = !!message.tag;
            const isSelected = selectedIds.includes(message.id);

            const classNames = [
              "chatlog-message",
              isTravel ? "travel" : "",
              isSelected ? "selected" : "",
              finished && isTravel && !isSelected ? "dimmed" : ""
            ]
              .filter(Boolean)
              .join(" ");

            return (
              <button
                key={message.id}
                type="button"
                className={classNames}
                onClick={() => handleClickMessage(message)}
              >
                {message.text}
              </button>
            );
          })}
        </div>

        <div className="chatlog-footer">
          <div className="timer">
            ⏱ {timeLeft.toString().padStart(2, "0")}
            초
          </div>
          <button type="button" className="small-button" onClick={handleSkip}>
            다음 힌트 사진 보기 →
          </button>
        </div>
      </div>
    </>
  );
}
