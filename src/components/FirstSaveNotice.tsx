'use client';

import { useState, useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { isFirstSave, markFirstSaveDone, profileCount } from '@/utils/profile';
import { isEnPath } from '@/utils/locale';

export default function FirstSaveNotice() {
  const [show, setShow] = useState(false);
  const isEn = isEnPath(usePathname());

  useEffect(() => {
    if (profileCount() > 0 && isFirstSave()) {
      setShow(true);
      markFirstSaveDone();
    }
  }, []);

  // 계산기 페이지에는 화면 아래 고정 CTA("계산하기")가 있다. 안내를 6초 뒤에
  // 스스로 내리고, 그 사이에도 CTA 를 가리지 않도록 CTA 높이만큼 위에 띄운다.
  useEffect(() => {
    if (!show) return;
    const t = setTimeout(() => setShow(false), 6000);
    return () => clearTimeout(t);
  }, [show]);

  if (!show) return null;

  return (
    <div
      role="status"
      className="fixed bottom-[calc(92px+env(safe-area-inset-bottom))] left-1/2 z-[300] flex w-[calc(100%-32px)] max-w-[420px] -translate-x-1/2 items-center gap-3 rounded-2xl bg-[#1B2A3D] px-4 py-3.5 text-white shadow-xl animate-[slideUp_0.3s_ease-out]"
    >
      <span className="text-lg flex-none">🔒</span>
      <div className="flex-1 min-w-0">
        <div className="text-[13px] font-bold">{isEn ? 'Your entries are saved automatically' : '입력값이 자동 저장됩니다'}</div>
        <div className="text-[11.5px] text-[#A0B0C0] mt-0.5">
          {isEn ? 'Stored only on this device — never sent to a server' : '이 기기에만 저장되며 서버로 전송되지 않습니다'}
        </div>
      </div>
      <button
        onClick={() => setShow(false)}
        className="text-[12px] font-bold text-[#6CB4FF] bg-transparent border-0 cursor-pointer flex-none hover:underline"
      >
        {isEn ? 'Got it' : '확인'}
      </button>
    </div>
  );
}
