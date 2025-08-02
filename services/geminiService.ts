
import { GoogleGenAI } from "@google/genai";
import type { AptitudeKey } from '../types';
import { APTITUDE_DESCRIPTIONS } from '../constants';

const getCareerAdvice = async (aptitudeKey: AptitudeKey): Promise<string> => {
    if (!process.env.API_KEY) {
        return "API 키가 설정되지 않았습니다. 관리자에게 문의하세요.";
    }

    try {
        const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
        const aptitudeInfo = APTITUDE_DESCRIPTIONS[aptitudeKey];

        const prompt = `
            당신은 대한민국 중학생을 위한 진로 상담 전문가입니다.
            한 중학생이 직업 흥미 검사를 마쳤고, 결과가 '${aptitudeInfo.title}: ${aptitudeInfo.description}' 유형으로 나왔습니다.

            이 학생을 위해 다음 내용을 포함하여 친절하고 이해하기 쉬운 어투로 답변을 작성해주세요 (Markdown 형식 사용):

            1.  **'${aptitudeInfo.title}' 유형 소개**: 이 유형의 특징과 강점을 간단하게 요약해주세요.
            2.  **추천 직업 (5가지)**: 이 유형에 잘 맞는 구체적인 직업 5가지를 추천하고, 각 직업이 어떤 일을 하는지 1-2문장으로 쉽게 설명해주세요.
            3.  **지금부터 할 수 있는 활동**: 추천된 진로와 관련하여 지금 당장 중학교 생활에서 실천해볼 수 있는 구체적인 활동(예: 동아리, 독서, 체험 활동 등)을 2-3가지 제안해주세요.

            결과는 명확하게 구분하여, 학생이 자신의 미래를 긍정적으로 탐색하는 데 도움이 되도록 격려하는 메시지를 담아주세요.
        `;

        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: prompt,
            config: {
                temperature: 0.7,
                topP: 1,
            }
        });

        return response.text;
    } catch (error) {
        console.error("Gemini API 호출 중 오류 발생:", error);
        return "진로 추천 정보를 불러오는 데 실패했습니다. 잠시 후 다시 시도해주세요.";
    }
};

export default getCareerAdvice;
