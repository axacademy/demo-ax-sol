import React, { useState, useRef } from 'react';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';
import type { Solution, ImplementationPhase, KPI, Risk } from '../types';

interface SolutionDisplayProps {
    solution: Solution;
    onReset: () => void;
}

// Helper component to parse and render text with markdown-style bolding (**text**)
const BoldableText: React.FC<{ text: string }> = ({ text }) => {
    if (!text) return null;
    const parts = text.split('**');
    return (
        <>
            {parts.map((part, index) =>
                index % 2 === 1 ? <strong key={index} className="font-semibold text-white">{part}</strong> : part
            )}
        </>
    );
};

// Component for each section of the report
const ReportSection: React.FC<{ title: string; children: React.ReactNode; icon?: React.ReactNode }> = ({ title, children, icon }) => (
    <section className="mb-10 last:mb-0">
        <div className="flex items-center mb-5">
            {icon && <div className="mr-3 text-[#00CFFF]">{icon}</div>}
            <h3 className="text-2xl font-bold text-slate-100 pb-2 border-b-2 border-slate-700 w-full">
                {title}
            </h3>
        </div>
        <div className="text-slate-300 leading-relaxed space-y-4 pl-2">
            {children}
        </div>
    </section>
);

const CheckIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 flex-shrink-0" viewBox="0 0 20 20" fill="currentColor">
        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
    </svg>
);

const ChartBarIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
    </svg>
);

const ShieldExclamationIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
    </svg>
);


export const SolutionDisplay: React.FC<SolutionDisplayProps> = ({ solution, onReset }) => {
    const [isDownloadingPdf, setIsDownloadingPdf] = useState(false);
    const reportRef = useRef<HTMLDivElement>(null);

    const handleDownloadPdf = async () => {
        const reportElement = reportRef.current;
        if (!reportElement) return;

        setIsDownloadingPdf(true);

        try {
            const canvas = await html2canvas(reportElement, {
                scale: 2,
                useCORS: true,
                backgroundColor: '#1C2E4A', // Dark background for PDF
            });
            
            const imgData = canvas.toDataURL('image/png');
            const pdf = new jsPDF('p', 'mm', 'a4');
            const pdfWidth = pdf.internal.pageSize.getWidth();
            const imgWidth = canvas.width;
            const imgHeight = canvas.height;
            const ratio = imgWidth / imgHeight;
            const pdfHeight = imgHeight * pdfWidth / imgWidth;
            
            let position = 0;
            let heightLeft = pdfHeight;
            
            pdf.addImage(imgData, 'PNG', 0, position, pdfWidth, pdfHeight);
            heightLeft -= pdf.internal.pageSize.getHeight();

            while (heightLeft > 0) {
                position = heightLeft - pdfHeight;
                pdf.addPage();
                pdf.addImage(imgData, 'PNG', 0, position, pdfWidth, pdfHeight);
                heightLeft -= pdf.internal.pageSize.getHeight();
            }

            pdf.save('AI_Business_Solution_Report.pdf');

        } catch (error) {
            console.error("PDF 생성 중 오류가 발생했습니다:", error);
            alert("PDF를 생성하는 데 실패했습니다. 다시 시도해주세요.");
        } finally {
            setIsDownloadingPdf(false);
        }
    };

    return (
        <div className="animate-fade-in">
            <div ref={reportRef} className="bg-slate-900/60 backdrop-blur-sm border border-slate-700 p-8 sm:p-10 rounded-2xl shadow-lg">
                <header className="text-center mb-12">
                    <h2 className="text-4xl font-extrabold text-white">
                        AI기반 과제개선 결과 보고서
                    </h2>
                    <p className="text-slate-300 mt-3 text-lg">
                        요청하신 과제에 관한 종합 분석 및 실행 제안입니다.
                    </p>
                </header>
                
                <div className="space-y-12">
                    <ReportSection title="Executive Summary">
                        <p className="text-lg italic text-slate-300">"<BoldableText text={solution.executiveSummary} />"</p>
                    </ReportSection>

                    <ReportSection title="As-Is: 현황 및 문제 분석">
                        <div className="space-y-5">
                            <p><BoldableText text={solution.problemAnalysis.introduction} /></p>
                            <ul className="space-y-3 pl-2">
                                {solution.problemAnalysis.painPoints.map((pp, index) => (
                                    <li key={index} className="flex items-start p-3 bg-slate-800/70 rounded-lg">
                                        <span className="mr-3 text-red-500 font-bold" aria-hidden="true">›</span>
                                        <div>
                                            <span className="font-semibold text-slate-100 pr-2">{pp.category}:</span>
                                            <BoldableText text={pp.description} />
                                        </div>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </ReportSection>

                    <ReportSection title="To-Be: AI 솔루션 제안">
                        <div className="space-y-5">
                            <h4 className="text-xl font-bold text-[#00CFFF] bg-sky-900/50 p-3 rounded-lg"><BoldableText text={solution.proposedSolution.serviceName} /></h4>
                            <p><BoldableText text={solution.proposedSolution.description} /></p>
                            <div>
                                <h5 className="font-semibold text-slate-100 mb-2">핵심 기능:</h5>
                                <ul className="space-y-2.5">
                                    {solution.proposedSolution.coreFeatures.map((feature, index) => (
                                        <li key={index} className="flex items-center text-[#8DFF57]">
                                            <CheckIcon />
                                            <span className="ml-3 text-slate-300"><BoldableText text={feature} /></span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    </ReportSection>

                    <ReportSection title="Implementation Plan: 실행 로드맵">
                        <div className="relative pl-6 border-l-2 border-sky-800">
                            {solution.implementationPlan.map((phase: ImplementationPhase) => (
                                <div key={phase.phase} className="mb-8 last:mb-0">
                                    <div className="absolute -left-[13px] top-1 h-6 w-6 bg-slate-900 border-2 border-[#00CFFF] rounded-full flex items-center justify-center">
                                        <span className="text-xs font-bold text-[#00CFFF]">{phase.phase}</span>
                                    </div>
                                    <div className="pl-4">
                                        <p className="text-sm font-semibold text-[#00CFFF]">{phase.duration}</p>
                                        <h5 className="font-bold text-lg text-slate-100"><BoldableText text={phase.title} /></h5>
                                        <p className="text-slate-300"><BoldableText text={phase.description} /></p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </ReportSection>

                    <ReportSection title="Tech & Data Stack">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            <div>
                                <h5 className="font-semibold text-slate-100 mb-3">필요 기술</h5>
                                <ul className="space-y-2">
                                    {solution.techAndDataStack.requiredTech.map((tech, index) => <li key={index} className="p-2 bg-slate-800/70 rounded">{tech}</li>)}
                                </ul>
                            </div>
                            <div>
                                <h5 className="font-semibold text-slate-100 mb-3">필요 데이터</h5>
                                <ul className="space-y-2">
                                    {solution.techAndDataStack.dataFields.map((field, index) => <li key={index} className="p-2 bg-slate-800/70 rounded">{field}</li>)}
                                </ul>
                            </div>
                        </div>
                    </ReportSection>
                    
                    <ReportSection title="Expected Outcomes & KPIs" icon={<ChartBarIcon />}>
                        <p className="mb-6"><BoldableText text={solution.expectedOutcomes.summary} /></p>
                        <div className="space-y-4">
                            {solution.expectedOutcomes.kpis.map((kpi: KPI, index) => (
                                <div key={index} className="p-4 border border-slate-700 rounded-lg bg-slate-800/70">
                                    <p className="font-bold text-slate-100"><BoldableText text={kpi.name} /> (<span className="text-[#00CFFF]">{kpi.metric}</span>)</p>
                                    <p className="text-sm text-slate-400"><BoldableText text={kpi.description} /></p>
                                </div>
                            ))}
                        </div>
                    </ReportSection>

                    <ReportSection title="Risk & Mitigation" icon={<ShieldExclamationIcon />}>
                         <div className="space-y-4">
                            {solution.riskAndMitigation.map((item: Risk, index) => (
                                <div key={index} className="p-4 bg-amber-900/50 border-l-4 border-amber-500 rounded-r-lg">
                                    <p className="font-semibold text-amber-300">⚠️ <BoldableText text={item.risk} /></p>
                                    <p className="text-sm text-amber-400 mt-1 pl-6">→ <BoldableText text={item.mitigation} /></p>
                                </div>
                            ))}
                        </div>
                    </ReportSection>
                </div>
            </div>
            <div className="mt-8 flex justify-center items-center gap-4">
                 <button
                    onClick={handleDownloadPdf}
                    disabled={isDownloadingPdf}
                    className="bg-[#00CFFF]/90 hover:bg-[#00CFFF] text-slate-900 font-bold py-3 px-6 rounded-lg transition-all duration-300 transform hover:scale-105 focus:outline-none focus:ring-4 focus:ring-sky-300/50 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none shadow-lg flex items-center"
                >
                    {isDownloadingPdf ? (
                        <>
                            <svg className="animate-spin -ml-1 mr-3 h-5 w-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                            </svg>
                            다운로드 중...
                        </>
                    ) : (
                        <>
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor">
                                <path fillRule="evenodd" d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm3.293-7.707a1 1 0 011.414 0L9 10.586V3a1 1 0 112 0v7.586l1.293-1.293a1 1 0 111.414 1.414l-3 3a1 1 0 01-1.414 0l-3-3a1 1 0 010-1.414z" clipRule="evenodd" />
                            </svg>
                            PDF로 다운로드 받기
                        </>
                    )}
                </button>
                <button
                    onClick={onReset}
                    className="bg-slate-700 hover:bg-slate-600 text-white font-bold py-3 px-6 rounded-lg transition-all duration-300 transform hover:scale-105 focus:outline-none focus:ring-4 focus:ring-slate-500 shadow-lg flex items-center"
                >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M4 2a1 1 0 011 1v2.101a7.002 7.002 0 0111.601 2.566 1 1 0 11-1.885.666A5.002 5.002 0 005.999 7H9a1 1 0 110 2H4a1 1 0 01-1-1V3a1 1 0 011-1zm.008 9.057a1 1 0 011.276.61A5.002 5.002 0 0014.001 13H11a1 1 0 110-2h5a1 1 0 011 1v5a1 1 0 11-2 0v-2.101a7.002 7.002 0 01-11.601-2.566 1 1 0 01.61-1.276z" clipRule="evenodd" />
                    </svg>
                    처음으로
                </button>
            </div>
        </div>
    );
};