
import React, { useState } from 'react';
import { UserRegion, UserCategory, CalculationResult } from '../types';

const Calculator: React.FC = () => {
  const [cost, setCost] = useState<string>('');
  const [region, setRegion] = useState<UserRegion>(UserRegion.SEOUL);
  const [category, setCategory] = useState<UserCategory>(UserCategory.GENERAL);
  const [result, setResult] = useState<CalculationResult | null>(null);

  const calculate = () => {
    const numCost = parseInt(cost);
    if (isNaN(numCost) || numCost <= 0) {
      alert("정확한 금액을 입력해주세요!");
      return;
    }

    const isYouth = category === UserCategory.YOUTH;
    const isLowIncome = category === UserCategory.LOW_INCOME;
    
    // Climate Card Pricing
    const climatePrice = isYouth ? 58000 : 65000;
    
    // K-Pass Refund Calculation
    let refundRate = 0.2;
    if (isYouth) refundRate = 0.3;
    if (isLowIncome) refundRate = 0.53;
    
    const kPassRefund = numCost * refundRate;
    const kPassNet = numCost - kPassRefund;

    let res: CalculationResult;

    if (region === UserRegion.GYEONGGI || region === UserRegion.NATIONWIDE) {
      res = {
        recommendedCard: "K-패스 (The 경기패스 / I-패스)",
        savings: kPassRefund,
        description: `광역버스, GTX 등을 이용하시는 경우 기후동행카드 사용이 불가능합니다.`,
        details: [
          `월 예상 환급액: 약 ${kPassRefund.toLocaleString()}원`,
          `실제 부담 예상액: ${kPassNet.toLocaleString()}원`,
          `경기/인천 주민은 횟수 제한 없이 추가 혜택이 적용될 수 있습니다.`
        ]
      };
    } else {
      // Seoul internal
      if (numCost > climatePrice && numCost > kPassNet) {
        if (climatePrice < kPassNet) {
          res = {
            recommendedCard: "기후동행카드",
            savings: numCost - climatePrice,
            description: `교통비가 많이 나오시는 서울 내부 이동자에게는 무제한 정기권이 가장 유리합니다.`,
            details: [
              `정기권 가격: ${climatePrice.toLocaleString()}원 (따릉이 포함)`,
              `K-패스 부담액(${kPassNet.toLocaleString()}원) 대비 약 ${(kPassNet - climatePrice).toLocaleString()}원 절약`,
              `횟수 상관 없이 서울 내 지하철/버스를 무제한으로 이용하세요.`
            ]
          };
        } else {
           res = {
            recommendedCard: "K-패스",
            savings: kPassRefund,
            description: `서울 내 이동이라도 환급 후 실부담액이 기후동행카드 가격보다 낮습니다.`,
            details: [
              `환급 예상액: ${kPassRefund.toLocaleString()}원`,
              `실부담액: ${kPassNet.toLocaleString()}원`,
              `기후동행카드(${climatePrice.toLocaleString()}원)보다 약 ${(climatePrice - kPassNet).toLocaleString()}원 저렴합니다.`
            ]
          };
        }
      } else if (numCost < 40000) {
        res = {
          recommendedCard: "일반 신용카드 (대중교통 할인)",
          savings: 0,
          description: `월 15회 미만 이용하거나 금액이 적은 경우 K-패스 환급 조건을 충족하기 어려울 수 있습니다.`,
          details: [
            `사용하시는 신용카드의 10~20% 대중교통 할인 혜택을 확인해보세요.`,
            `K-패스 환급은 월 15회 이상 사용 시에만 적용됩니다.`
          ]
        };
      } else {
        res = {
          recommendedCard: "K-패스",
          savings: kPassRefund,
          description: `환급 혜택을 받는 것이 기후동행카드보다 유리한 구간입니다.`,
          details: [
            `월 환급액: ${kPassRefund.toLocaleString()}원`,
            `실부담액: ${kPassNet.toLocaleString()}원`
          ]
        };
      }
    }

    setResult(res);
  };

  return (
    <div id="calculator" className="max-w-4xl mx-auto px-4 py-16">
      <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-slate-100">
        <div className="bg-gradient-to-r from-blue-600 to-indigo-700 px-8 py-10 text-white text-center">
          <h2 className="text-3xl font-bold mb-2">🧮 나에게 유리한 카드는?</h2>
          <p className="opacity-80">몇 가지 정보만 입력하면 최적의 카드를 추천해 드립니다.</p>
        </div>
        
        <div className="p-8 md:p-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">월 예상 교통비 (원)</label>
              <div className="relative">
                <input 
                  type="number" 
                  value={cost}
                  onChange={(e) => setCost(e.target.value)}
                  placeholder="예: 80000"
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all outline-none"
                />
                <span className="absolute right-4 top-3.5 text-slate-400 font-medium">원</span>
              </div>
            </div>
            
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">주 이동 지역/패턴</label>
              <select 
                value={region}
                onChange={(e) => setRegion(e.target.value as UserRegion)}
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 transition-all outline-none appearance-none"
              >
                <option value={UserRegion.SEOUL}>서울 내부 (시내버스/지하철)</option>
                <option value={UserRegion.GYEONGGI}>수도권 광역 (경기/인천/GTX)</option>
                <option value={UserRegion.NATIONWIDE}>전국 단위 이동</option>
              </select>
            </div>

            <div className="md:col-span-2">
              <label className="block text-sm font-semibold text-slate-700 mb-2">대상자 구분</label>
              <div className="grid grid-cols-3 gap-3">
                {[
                  { id: UserCategory.GENERAL, label: '일반' },
                  { id: UserCategory.YOUTH, label: '청년(19-34세)' },
                  { id: UserCategory.LOW_INCOME, label: '저소득층' }
                ].map((item) => (
                  <button
                    key={item.id}
                    onClick={() => setCategory(item.id)}
                    className={`py-3 px-4 rounded-xl text-sm font-semibold border transition-all ${
                      category === item.id 
                        ? 'bg-blue-600 text-white border-blue-600 shadow-md' 
                        : 'bg-white text-slate-600 border-slate-200 hover:border-blue-300'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <button 
            onClick={calculate}
            className="w-full py-4 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-2xl shadow-lg shadow-blue-200 transition-all transform hover:-translate-y-1 active:scale-95 mb-10"
          >
            추천 결과 보기
          </button>

          {result && (
            <div className="bg-slate-50 rounded-2xl p-8 border border-blue-100 animate-in fade-in slide-in-from-bottom-4 duration-500">
              <div className="flex items-center gap-3 mb-4">
                <div className="bg-blue-600 text-white p-2 rounded-lg">
                  <i className="fas fa-award"></i>
                </div>
                <h3 className="text-2xl font-bold text-slate-900">{result.recommendedCard}</h3>
              </div>
              
              <p className="text-slate-600 mb-6 leading-relaxed">
                {result.description}
              </p>
              
              <div className="space-y-3">
                {result.details.map((detail, idx) => (
                  <div key={idx} className="flex items-start gap-3 text-slate-700">
                    <i className="fas fa-check-circle text-blue-500 mt-1"></i>
                    <span className="font-medium">{detail}</span>
                  </div>
                ))}
              </div>

              {result.savings > 0 && (
                <div className="mt-8 pt-6 border-t border-slate-200 text-center">
                  <span className="text-slate-500 text-sm block mb-1">한 달 평균 예상 절약액</span>
                  <span className="text-4xl font-black text-blue-600">
                    약 {result.savings.toLocaleString()}원
                  </span>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Calculator;
