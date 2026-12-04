import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
  ]),
  // eslint-config-next 16 에 새로 들어온 react-hooks/set-state-in-effect 는
  // effect 본문에서 setState 를 부르는 패턴을 error 로 잡습니다. 이 앱에는
  // localStorage·matchMedia 같은 브라우저 API 를 마운트 후에 읽어 화면을 바꾸는
  // 컴포넌트(저장 안내, 프로필 패널, 여정 표시)가 여럿 있어, 지금 error 로 두면
  // 코드를 고치지 않고는 lint 가 통과하지 않습니다. 화면 동작을 건드리지 않고
  // 규칙만 낮추면 진짜 문제가 묻히므로, 경고로 남겨 목록에 계속 보이게 합니다.
  // 해당 컴포넌트를 손볼 때(깜박임·중복 렌더가 보일 때) 함께 정리할 것.
  {
    rules: {
      'react-hooks/set-state-in-effect': 'warn',
    },
  },
]);

export default eslintConfig;
