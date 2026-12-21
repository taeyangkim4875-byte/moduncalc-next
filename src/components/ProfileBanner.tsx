'use client';

import { profileLabels } from '@/utils/profile';

interface ProfileBannerProps {
  filledKeys: string[];
  /** 저장된 값을 지우고 이 화면을 기본값으로 되돌린다 */
  onReset?: () => void;
  onEdit?: () => void;
}

export default function ProfileBanner({ filledKeys, onReset, onEdit }: ProfileBannerProps) {
  if (filledKeys.length === 0) return null;

  const labels = profileLabels(filledKeys) || filledKeys.join(', ');

  return (
    <div className="bg-[#EBF4FF] border border-[#B8D4F0] rounded-xl px-3.5 py-2.5 mb-3.5 flex items-center justify-between gap-2">
      <div className="flex items-center gap-2 min-w-0">
        <span className="text-base flex-none" aria-hidden="true">💾</span>
        <span className="text-[12.5px] font-semibold text-[#1B64A7] truncate">
          저장된 {labels} 반영됨
        </span>
      </div>
      <div className="flex items-center gap-2 flex-none">
        {onReset && (
          <button
            type="button"
            onClick={onReset}
            className="text-[12px] font-bold text-[#1B64A7] bg-transparent border-0 cursor-pointer hover:underline min-h-[28px] px-1"
          >
            초기화
          </button>
        )}
        {onEdit && (
          <button
            type="button"
            onClick={onEdit}
            className="text-[12px] font-bold text-[#1B64A7] bg-transparent border-0 cursor-pointer hover:underline min-h-[28px] px-1"
          >
            수정
          </button>
        )}
      </div>
    </div>
  );
}
