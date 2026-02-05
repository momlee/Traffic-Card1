
import React, { useState } from 'react';
import { COLORS, CASE_CARDS } from './constants';
import Calculator from './components/Calculator';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'kpass' | 'climate' | 'modu'>('kpass');

  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="sticky top-0 z-40 w-full glass-morphism border-b border-slate-200">
        <div className="container mx-auto px-4 h-20 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center text-white shadow-lg">
              <i className="fas fa-bus text-xl"></i>
            </div>
            <span className="text-2xl font-black tracking-tight text-slate-900">교통비.zip</span>
          </div>
          {/* Nav buttons removed per request */}
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative pt-24 pb-32 overflow-hidden bg-slate-900 text-white">
        <div className="absolute inset-0 opacity-20 pointer-events-none">
          <div className="absolute top-0 -left-1/4 w-1/2 h-1/2 bg-blue-500 rounded-full blur-[120px]"></div>
          <div className="absolute bottom-0 -right-1/4 w-1/2 h-1/2 bg-emerald-500 rounded-full blur-[120px]"></div>
        </div>
        
        <div className="container mx-auto px-4 relative z-10 text-center">
          <span className="inline-block py-1 px-4 bg-blue-600/20 text-blue-400 rounded-full text-sm font-bold border border-blue-600/30 mb-6">
            2025년 최신 개편안 완벽 반영
          </span>
          <h1 className="text-4xl md:text-7xl font-black mb-6 leading-tight">
            교통비, <span className="text-blue-500">아는 만큼</span><br />돌려받습니다! 💸
          </h1>
          <p className="text-xl md:text-2xl text-slate-400 max-w-2xl mx-auto mb-12">
            전국민 K-패스부터 서울 무제한 기후동행카드까지,<br />나에게 딱 맞는 카드를 3초 만에 찾아보세요.
          </p>
          {/* Action buttons removed per request */}
        </div>
      </section>

      {/* Quick Choice Section */}
      <section id="decision" className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-4">어떤 카드를 써야 할까요? 🤔</h2>
            <p className="text-slate-500 text-lg">가장 비슷한 나의 상황을 선택해보세요.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {CASE_CARDS.map((item, idx) => (
              <div key={idx} className="group p-10 bg-slate-50 rounded-3xl border border-slate-100 transition-all hover:bg-white hover:shadow-2xl hover:border-blue-500/30 hover:-translate-y-2">
                {item.icon}
                <h3 className="text-2xl font-bold mb-4 text-slate-800">{item.title}</h3>
                <p className="text-slate-500 mb-8 leading-relaxed">{item.desc}</p>
                <div className="flex items-center gap-2">
                  <span className="text-sm font-bold text-slate-400 uppercase tracking-widest">Recommended</span>
                  <span className={`px-4 py-1 rounded-lg text-sm font-bold ${item.badgeClass}`}>
                    {item.recommend}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Comparison Detail Section */}
      <section id="comparison" className="py-24 bg-slate-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 text-center mb-12">🔍 카드별 상세 혜택 비교</h2>
          
          <div className="max-w-5xl mx-auto">
            {/* Tabs Trigger */}
            <div className="flex flex-wrap justify-center gap-2 mb-10">
              {[
                { id: 'kpass', label: 'K-패스 (전국민 환급)' },
                { id: 'climate', label: '기후동행카드 (서울 무제한)' },
                { id: 'modu', label: '모두의 카드' }
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`px-6 py-3 rounded-full font-bold transition-all ${
                    activeTab === tab.id 
                      ? 'bg-slate-900 text-white shadow-lg' 
                      : 'bg-white text-slate-500 border border-slate-200 hover:border-slate-400'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Tab Contents */}
            <div className="bg-white rounded-[2rem] shadow-2xl overflow-hidden border border-slate-100 p-8 md:p-12 animate-in fade-in duration-500">
              {activeTab === 'kpass' && (
                <div className="space-y-8">
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 bg-blue-100 rounded-2xl flex items-center justify-center text-blue-600 text-2xl">
                      <i className="fas fa-wallet"></i>
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-blue-600">K-패스 (전국 환급형)</h3>
                      <p className="text-slate-500">전국 어디서나, 많이 탄 만큼 돌려받으세요.</p>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="p-6 bg-slate-50 rounded-2xl border border-slate-100">
                      <h4 className="font-bold text-slate-900 mb-2">대상 및 조건</h4>
                      <ul className="text-slate-600 space-y-2 text-sm">
                        <li>• 만 19세 이상 전국민</li>
                        <li>• 월 15회 이상 이용 시 최대 60회 환급</li>
                        <li>• 신용/체크카드 발급 필수</li>
                      </ul>
                    </div>
                    <div className="p-6 bg-blue-50 rounded-2xl border border-blue-100">
                      <h4 className="font-bold text-blue-900 mb-2">환급률 (강점!)</h4>
                      <ul className="text-blue-900 space-y-2 text-sm font-semibold">
                        <li>• 일반: 20%</li>
                        <li>• 청년: 30% (만 19~34세)</li>
                        <li>• 저소득층: 최대 53%</li>
                      </ul>
                    </div>
                  </div>
                  
                  <div className="p-6 bg-slate-900 text-white rounded-2xl">
                    <h4 className="font-bold mb-3 flex items-center gap-2">
                      <i className="fas fa-info-circle text-blue-400"></i>
                      이용 가능 수단
                    </h4>
                    <p className="text-slate-300 text-sm leading-relaxed">
                      전국 시내버스, 지하철, <strong className="text-white">신분당선, GTX, 광역버스</strong> 포함 모든 대중교통 이용 가능. 
                      단, 시외(고속)버스와 KTX/SRT는 제외됩니다.
                    </p>
                  </div>
                </div>
              )}

              {activeTab === 'climate' && (
                <div className="space-y-8">
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 bg-emerald-100 rounded-2xl flex items-center justify-center text-emerald-600 text-2xl">
                      <i className="fas fa-leaf"></i>
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-emerald-600">기후동행카드 (서울 정기권)</h3>
                      <p className="text-slate-500">서울 지하철·버스를 한 달 내내 무제한으로.</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="p-6 bg-slate-50 rounded-2xl border border-slate-100">
                      <h4 className="font-bold text-slate-900 mb-2">가격 (30일권)</h4>
                      <ul className="text-slate-600 space-y-2 text-sm">
                        <li>• 62,000원 (따릉이 제외)</li>
                        <li>• 65,000원 (따릉이 포함)</li>
                        <li className="text-emerald-600 font-bold">• 청년 할인: 55,000원 / 58,000원</li>
                      </ul>
                    </div>
                    <div className="p-6 bg-orange-50 rounded-2xl border border-orange-100">
                      <h4 className="font-bold text-orange-900 mb-2">사용 주의사항 ⚠️</h4>
                      <ul className="text-orange-900 space-y-2 text-sm">
                        <li>• 신분당선, 광역버스, GTX 이용 불가</li>
                        <li>• 서울 외부 하차 시 승무원에 의해 별도 징수</li>
                        <li>• 모바일 카드(안드로이드) 또는 실물 카드 구매</li>
                      </ul>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'modu' && (
                <div className="space-y-8">
                   <div className="flex items-center gap-4">
                    <div className="w-14 h-14 bg-purple-100 rounded-2xl flex items-center justify-center text-purple-600 text-2xl">
                      <i className="fas fa-magic"></i>
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-purple-600">모두의 카드</h3>
                      <p className="text-slate-500">많이 쓸수록 유리한 K-패스의 진화형.</p>
                    </div>
                  </div>
                  
                  <div className="p-8 bg-slate-50 rounded-3xl border-2 border-dashed border-purple-200 text-center">
                    <p className="text-slate-600 mb-4">
                      기존 비율 환급에서 <strong className="text-purple-600">'기준 금액 초과분 전액 환급'</strong> 방식으로 변경될 예정입니다.
                    </p>
                    <div className="inline-block px-4 py-2 bg-purple-600 text-white rounded-full text-xs font-bold mb-6">
                      예상 기준 금액: 5.5만원
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-left max-w-xl mx-auto">
                      <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-100">
                        <span className="text-xs text-slate-400 block mb-1">교통비 6만원 사용 시</span>
                        <p className="font-bold text-slate-800">5,000원 환급 예상</p>
                      </div>
                      <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-100">
                        <span className="text-xs text-slate-400 block mb-1">교통비 10만원 사용 시</span>
                        <p className="font-bold text-slate-800 underline decoration-purple-400 decoration-4">45,000원 환급 예상</p>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Calculator Section */}
      <Calculator />

      {/* Footer */}
      <footer className="bg-slate-900 text-white py-20 border-t border-slate-800">
        <div className="container mx-auto px-4 text-center">
          <div className="flex items-center justify-center gap-2 mb-8">
             <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white">
              <i className="fas fa-bus text-sm"></i>
            </div>
            <span className="text-xl font-bold tracking-tight">교통비.zip</span>
          </div>
          <p className="text-slate-500 max-w-lg mx-auto mb-10 text-sm leading-relaxed">
            본 서비스는 공식 공공 데이터와 지자체 발표 자료를 기반으로 제작된 프로토타입 안내 사이트입니다. 
            정확한 환급액과 혜택은 각 카드사 및 관계 기관 홈페이지에서 한 번 더 확인하시기 바랍니다.
          </p>
          <div className="flex justify-center gap-6 mb-10 text-slate-400">
            <a href="#" className="hover:text-white transition-colors"><i className="fab fa-github text-xl"></i></a>
            <a href="#" className="hover:text-white transition-colors"><i className="fab fa-facebook text-xl"></i></a>
            <a href="#" className="hover:text-white transition-colors"><i className="fab fa-instagram text-xl"></i></a>
          </div>
          <div className="text-slate-600 text-xs">
            © 2025 Traffic Card Zip Guide. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
