export type TravelType = "sea" | "mountain" | "fortress";

export type TransportChoice = "sportsCar" | "smallCar" | "bike" | null;

export type SceneId =
  | "start"
  | "chatLog"
  | "hintPhoto"
  | "transportSelect"
  | "roadMinigame"
  | "cafeQuiz"
  | "villainText"
  | "battleSelect"
  | "battleMountain"
  | "battleFortress"
  | "battleSea"
  | "ending";

export interface GameState {
  scene: SceneId;
  travelType: TravelType | null;
  transport: TransportChoice;
  travelCost: number;
  affection: number;
  clueScore: {
    sea: number;
    mountain: number;
    fortress: number;
  };
}
