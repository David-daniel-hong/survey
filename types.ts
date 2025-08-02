
export enum AptitudeType {
  R = '현실형 (R)',
  I = '탐구형 (I)',
  A = '예술형 (A)',
  S = '사회형 (S)',
  E = '진취형 (E)',
  C = '사무형 (C)',
}

export type AptitudeKey = keyof typeof AptitudeType;

export interface Question {
  id: number;
  options: [
    { text: string; type: AptitudeKey },
    { text: string; type: AptitudeKey }
  ];
}

export type AnswerScores = Record<AptitudeKey, number>;
