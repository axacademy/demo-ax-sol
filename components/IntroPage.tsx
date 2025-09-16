import React from 'react';

// Icons
const PainPointIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
);

const SolutionIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
    </svg>
);

const EffectIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 18L9 11.25l4.306 4.307a11.95 11.95 0 015.814-5.519l2.74-1.22m0 0l-5.94-2.28m5.94 2.28l-2.28 5.941" />
    </svg>
);

const cardData = [
    {
        icon: <PainPointIcon />,
        title: "PainPoint 분석",
        points: [
            "반복되는 수작업과 비효율적인 프로세스",
            "데이터 기반 의사결정의 한계",
            "시간·비용 대비 낮은 생산성",
        ],
        color: "text-red-400",
    },
    {
        icon: <SolutionIcon />,
        title: "AI 해결 방안",
        points: [
            "업무 프로세스 자동화 (RPA + AI)",
            "데이터 인사이트 도출 및 예측 분석",
            "맞춤형 AI 도구 도입 컨설팅",
        ],
        color: "text-[#00CFFF]",
    },
    {
        icon: <EffectIcon />,
        title: "기대 효과",
        points: [
            "업무 시간 30% 이상 단축",
            "비용 효율성 향상 및 리소스 최적화",
            "데이터 기반 의사결정으로 혁신 가속",
        ],
        color: "text-[#8DFF57]",
    },
];

interface IntroPageProps {
  onSample: () => void;
}

export const IntroPage: React.FC<IntroPageProps> = ({ onSample }) => {
    return (
        <div className="w-full max-w-5xl mx-auto my-auto animate-fade-in text-white p-4 flex flex-col justify-center min-h-[80vh]">
            <header className="text-center mb-16">
                <h1 className="text-4xl md:text-5xl font-bold leading-tight mb-4">
                    AI로 여는 업무혁신,
                    <br />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00CFFF] to-[#8DFF57]">새로운 경쟁력의 시작</span>
                </h1>
                <p className="mt-4 text-lg text-slate-300 max-w-2xl mx-auto">
                    PainPoint 분석부터 기대효과까지, 실행 가능한 AI기반 과제개선 솔루션을 제시합니다.
                </p>
            </header>

            <div className="grid md:grid-cols-3 gap-8 mb-16">
                {cardData.map((card, index) => (
                    <div key={index} className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-2xl p-6 flex flex-col transform hover:scale-105 hover:border-[#00CFFF] transition-all duration-300 shadow-lg">
                        <div className={`mb-4 ${card.color}`}>
                            {card.icon}
                        </div>
                        <h2 className="text-xl font-bold mb-3 text-slate-100">{card.title}</h2>
                        <ul className="space-y-2.5 text-slate-400 text-sm">
                            {card.points.map((point, pIndex) => (
                                <li key={pIndex} className="flex items-start">
                                    <svg className="h-4 w-4 mr-2 mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                    </svg>
                                    <span>{point}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                ))}
            </div>

            <div className="text-center">
                <button
                    onClick={onSample}
                    className="bg-gradient-to-r from-[#00CFFF] to-[#8DFF57] text-slate-900 py-3 px-10 rounded-full font-bold text-lg transition-all duration-300 transform hover:scale-105 hover:brightness-110 focus:outline-none focus:ring-4 focus:ring-sky-300/50 shadow-2xl shadow-[#00CFFF]/20"
                >
                    AX과제개선 서비스 체험하기
                </button>
                 <div className="mt-6 flex justify-center">
                    <a
                        href="https://digitaltransformation.co.kr/ax-contact/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-slate-300 hover:text-[#00CFFF] font-semibold py-2 px-6 rounded-full transition-colors duration-300 flex items-center gap-2 group w-full sm:w-auto justify-center"
                    >
                        AX과제개선 서비스 문의하기
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 transition-transform group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                        </svg>
                    </a>
                </div>
            </div>
        </div>
    );
};