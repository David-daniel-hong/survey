
import type { Question, AptitudeKey } from './types';
import { AptitudeType } from './types';

export const QUESTIONS: Question[] = [
  {
    id: 1,
    options: [
      { text: '만들기, 조립하기 등 손으로 하는 활동을 좋아한다.', type: 'R' },
      { text: '관찰하고 분석하며 원리를 파악하는 것을 좋아한다.', type: 'I' },
    ],
  },
  {
    id: 2,
    options: [
      { text: '새롭고 독창적인 아이디어를 내는 것을 즐긴다.', type: 'A' },
      { text: '다른 사람을 돕거나 가르치는 일에 보람을 느낀다.', type: 'S' },
    ],
  },
  {
    id: 3,
    options: [
      { text: '팀을 이끌고 목표를 향해 나아가는 것을 좋아한다.', type: 'E' },
      { text: '자료를 정리하고 계획에 따라 꼼꼼하게 일하는 것을 선호한다.', type: 'C' },
    ],
  },
  {
    id: 4,
    options: [
      { text: '과학 실험이나 컴퓨터 프로그래밍에 흥미가 있다.', type: 'I' },
      { text: '음악, 미술, 글쓰기 등 예술 활동에 관심이 많다.', type: 'A' },
    ],
  },
  {
    id: 5,
    options: [
      { text: '친구들의 고민을 들어주고 상담해주는 역할을 자주 한다.', type: 'S' },
      { text: '발표나 토론에서 내 주장을 설득력 있게 말하는 편이다.', type: 'E' },
    ],
  },
  {
    id: 6,
    options: [
      { text: '정해진 규칙과 절차에 따라 일하는 것이 편안하다.', type: 'C' },
      { text: '기계를 다루거나 야외에서 활동하는 것을 좋아한다.', type: 'R' },
    ],
  },
  {
    id: 7,
    options: [
      { text: '상상력을 발휘하여 무언가를 꾸미고 표현하는 것을 즐긴다.', type: 'A' },
      { text: '다른 사람들을 설득하여 무언가를 판매하거나 홍보하는 것에 자신있다.', type: 'E' },
    ],
  },
  {
    id: 8,
    options: [
      { text: '운동이나 요리처럼 몸을 움직여 결과물을 만드는 것을 좋아한다.', type: 'R' },
      { text: '동아리나 봉사활동처럼 여러 사람과 어울리는 것을 즐긴다.', type: 'S' },
    ],
  },
  {
    id: 9,
    options: [
      { text: '복잡한 문제를 논리적으로 풀어나가는 과정이 재미있다.', type: 'I' },
      { text: '계획을 세우고 깔끔하게 기록, 정리하는 습관이 있다.', type: 'C' },
    ],
  },
  {
    id: 10,
    options: [
      { text: '다른 사람들과 협력하여 공동의 목표를 이루는 것을 좋아한다.', type: 'S' },
      { text: '나만의 개성과 스타일을 중요하게 생각한다.', type: 'A' },
    ],
  },
];

export const APTITUDE_DESCRIPTIONS: Record<AptitudeKey, { title: string; description: string; icon: string }> = {
    R: { title: AptitudeType.R, description: '손재주가 좋고 활동적인 실천가', icon: 'wrench-screwdriver' },
    I: { title: AptitudeType.I, description: '지적 호기심이 많은 논리적인 사색가', icon: 'beaker' },
    A: { title: AptitudeType.A, description: '감성이 풍부하고 독창적인 창조가', icon: 'paint-brush' },
    S: { title: AptitudeType.S, description: '사람들을 돕고 이해하는 따뜻한 봉사가', icon: 'users' },
    E: { title: AptitudeType.E, description: '목표를 향해 나아가는 열정적인 지도자', icon: 'megaphone' },
    C: { title: AptitudeType.C, description: '꼼꼼하고 계획적인 안정적인 조직가', icon: 'archive-box' },
};
