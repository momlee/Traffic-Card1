
import React from 'react';

export const COLORS = {
  KPASS: 'blue-600',
  CLIMATE: 'emerald-500',
  MODU: 'purple-600',
  ACCENT: 'orange-500'
};

export const CASE_CARDS = [
  {
    icon: <i className="fas fa-map-marker-alt text-4xl mb-4 text-emerald-500"></i>,
    title: "서울 '안'에서만 이동",
    desc: "출퇴근도 서울, 약속도 서울! 월 교통비가 6만 5천원 이상 나온다.",
    recommend: "기후동행카드",
    badgeClass: "bg-emerald-100 text-emerald-700"
  },
  {
    icon: <i className="fas fa-subway text-4xl mb-4 text-blue-600"></i>,
    title: "광역버스 / 신분당선",
    desc: "경기/인천에서 서울로 출근하거나, GTX, 신분당선을 주로 이용한다.",
    recommend: "K-패스",
    badgeClass: "bg-blue-100 text-blue-700"
  },
  {
    icon: <i className="fas fa-piggy-bank text-4xl mb-4 text-orange-500"></i>,
    title: "가끔 타는 대중교통",
    desc: "월 15회 미만으로 탑승하거나, 교통비가 5만원 이하다.",
    recommend: "일반 신용카드 할인",
    badgeClass: "bg-orange-100 text-orange-700"
  }
];
