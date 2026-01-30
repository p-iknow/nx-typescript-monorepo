# pnpm Hoist 설정과 Storybook 호환성

## 배경: 패키지 매니저가 의존성을 설치하는 방식

### node_modules란?

JavaScript 프로젝트에서 `npm install`이나 `pnpm install`을 실행하면 외부 라이브러리(의존성)가 `node_modules/` 폴더에 설치된다. 코드에서 `import React from 'react'`라고 쓰면, Node.js는 이 `node_modules/` 폴더에서 `react` 패키지를 찾는다.

```
my-project/
├── package.json          ← "react"를 의존성으로 선언
├── node_modules/
│   └── react/            ← 여기서 찾음
└── src/
    └── App.tsx           ← import React from 'react'
```

### npm/yarn이 만드는 node_modules (flat 구조)

npm과 yarn classic은 모든 의존성을 `node_modules/` 한 폴더에 나란히 설치한다. 이걸 **flat(평탄한) 구조**라고 부른다.

예를 들어 `react`가 내부적으로 `loose-envify`를 사용한다면:

```
node_modules/
├── react/                  ← 내가 설치한 것
├── loose-envify/           ← react가 필요한 것인데, 같은 레벨에 설치됨
└── some-other-package/     ← 다른 패키지의 의존성도 여기에
```

이 구조의 문제: **내가 직접 설치하지 않은 패키지도 import할 수 있다.**

```tsx
// package.json에 loose-envify를 선언하지 않았는데도 작동함
import looseEnvify from 'loose-envify'  // ← phantom dependency!
```

`loose-envify`는 `react`가 내부적으로 쓰는 것이지, 내 프로젝트가 직접 선언한 의존성이 아니다. 그런데 flat 구조에서는 같은 `node_modules/`에 있으니까 접근이 된다. 이것을 **phantom dependency(유령 의존성)** 라고 부른다.

phantom dependency가 위험한 이유: `react`가 버전 업데이트를 하면서 `loose-envify`를 더 이상 사용하지 않으면, 어느 날 갑자기 내 코드가 깨진다. 내가 직접 설치한 적이 없으니까.

### pnpm이 만드는 node_modules (격리 구조)

pnpm은 이 문제를 해결하기 위해 완전히 다른 `node_modules/` 구조를 사용한다.

#### 1단계: 글로벌 스토어

pnpm은 패키지 파일을 컴퓨터 전체에서 딱 한 벌만 저장한다. 이걸 **글로벌 스토어**(보통 `~/.local/share/pnpm/store/`)라고 부른다. 10개 프로젝트에서 `react@19.2.4`를 쓰더라도 디스크에는 한 벌만 존재한다.

#### 2단계: 하드링크

프로젝트의 `node_modules/` 안에는 글로벌 스토어에 있는 파일을 가리키는 **하드링크**가 만들어진다. 하드링크는 파일의 복사본이 아니라 같은 파일을 가리키는 또 다른 이름이다. 그래서 디스크 공간을 거의 차지하지 않는다.

#### 3단계: .pnpm 가상 스토어

실제 파일들은 `node_modules/.pnpm/` 안에 정리된다. 이 폴더를 **가상 스토어**라고 부른다. "가상"이라고 하는 이유는 실제 파일이 여기에 복사되는 게 아니라 글로벌 스토어를 하드링크로 참조하기 때문이다.

```
node_modules/
├── .pnpm/                                    ← 가상 스토어
│   ├── react@19.2.4/
│   │   └── node_modules/
│   │       └── react/                        ← 글로벌 스토어를 하드링크로 참조
│   ├── storybook@10.2.1/
│   │   └── node_modules/
│   │       ├── storybook/                    ← 글로벌 스토어 하드링크
│   │       ├── ws/                           ← storybook이 선언한 의존성
│   │       └── esbuild/                      ← storybook이 선언한 의존성
│   │       (❌ @storybook/react-vite는 없음 — storybook이 선언한 의존성이 아니므로)
│   └── @storybook+react-vite@10.2.1/
│       └── node_modules/
│           └── @storybook/
│               └── react-vite/               ← 글로벌 스토어 하드링크
├── react -> .pnpm/react@19.2.4/.../react                  ← symlink
└── storybook -> .pnpm/storybook@10.2.1/.../storybook      ← symlink
```

프로젝트 루트의 `node_modules/react`는 `.pnpm/react@19.2.4/.../react`를 가리키는 **symlink(바로가기)** 다. 실제 파일은 가상 스토어에 있고, 가상 스토어의 파일은 글로벌 스토어의 하드링크다.

#### 핵심: 격리

가상 스토어 안에서 각 패키지는 자기만의 `node_modules/`를 갖고, 거기에는 **그 패키지가 `package.json`에 직접 선언한 의존성만** 들어있다.

`storybook@10.2.1`의 `node_modules/`에는 `ws`, `esbuild` 같은 storybook이 직접 선언한 의존성만 있다. `@storybook/react-vite`는 storybook의 dependency가 아니므로 여기에 없다. 이것이 npm의 flat 구조와 근본적으로 다른 점이다.

### Node.js가 패키지를 찾는 방법

코드에서 `import '@storybook/react-vite'`를 하면 Node.js는 다음 순서로 찾는다:

1. 현재 파일이 있는 폴더의 `node_modules/`
2. 한 단계 상위 폴더의 `node_modules/`
3. 또 한 단계 상위 폴더의 `node_modules/`
4. ... 루트까지 반복
5. 못 찾으면 `ERR_MODULE_NOT_FOUND` 에러

pnpm에서 `.pnpm/storybook@10.2.1/node_modules/storybook/`의 코드가 `@storybook/react-vite`를 import하면:

```
1단계: .pnpm/storybook@10.2.1/node_modules/@storybook/react-vite  → ❌ 없음
2단계: .pnpm/storybook@10.2.1/node_modules/                        → (이미 봤음)
3단계: .pnpm/node_modules/@storybook/react-vite                    → ★ hoisting 영역
4단계: node_modules/@storybook/react-vite                           → (있을 수도 있음)
```

3단계의 `.pnpm/node_modules/`가 **hoisting 영역**이다. 이 폴더에 패키지가 있으면 `.pnpm` 안의 모든 패키지에서 접근할 수 있다.

## hoisting이란?

"hoist"는 영어로 "끌어올리다"라는 뜻이다. pnpm에서 hoisting은 특정 패키지를 `.pnpm/node_modules/`에 symlink로 올려놓아서, 가상 스토어 안의 다른 패키지들이 접근할 수 있게 만드는 것이다.

hoisting을 켜면:

```
node_modules/.pnpm/
├── node_modules/                          ← hoisting 영역 (여기에 올려놓음)
│   ├── storybook -> .../storybook
│   └── @storybook/
│       └── react-vite -> .../react-vite   ← ✅ 이제 storybook이 찾을 수 있음
├── storybook@10.2.1/
│   └── node_modules/
│       └── storybook/                     ← 3단계에서 상위의 hoisting 영역을 찾게 됨
└── @storybook+react-vite@10.2.1/
    └── ...
```

hoisting을 끄면:

```
node_modules/.pnpm/
├── node_modules/                          ← 비어있음
├── storybook@10.2.1/
│   └── node_modules/
│       └── storybook/                     ← ❌ @storybook/react-vite를 어디서도 못 찾음
└── @storybook+react-vite@10.2.1/
    └── ...
```

## 이 프로젝트에서 발생한 문제

### 에러 발생 상황

```
SB_CORE-SERVER_0002 (CriticalPresetLoadError): Storybook failed to load the following preset: @storybook/react-vite/preset.

Error [ERR_MODULE_NOT_FOUND]: Cannot find package '@storybook/react-vite'
```

### 왜 발생했는가

Storybook의 아키텍처는 CLI(`storybook` 패키지)와 프레임워크(`@storybook/react-vite` 패키지)가 분리되어 있다. CLI는 `.storybook/main.ts`에서 설정된 프레임워크 이름을 읽어 런타임에 `import('@storybook/react-vite')`를 실행한다.

```
사용자의 package.json:
  devDependencies:
    "storybook": "^10.2.1"               ← CLI
    "@storybook/react-vite": "^10.2.1"   ← 프레임워크

storybook의 package.json:
  dependencies:
    "ws": ...,
    "esbuild": ...,
    (❌ @storybook/react-vite는 여기에 없다 — 직접 의존하지 않으므로)
```

npm에서는 둘 다 같은 `node_modules/`에 flat하게 설치되므로 서로 접근할 수 있다. 하지만 pnpm의 격리 구조에서 `hoist=false`이면 `storybook`은 자기 의존성만 볼 수 있고, `@storybook/react-vite`는 그 안에 없다.

## .npmrc hoisting 설정 상세

### `hoist` (기본값: `true`)

`.pnpm/node_modules/` hoisting 영역을 사용할지 말지를 결정한다.

```ini
# 모든 hoisting 비활성화
# .pnpm/node_modules/ 가 완전히 빈 상태가 됨
hoist=false

# hoisting 활성화 (기본값)
# hoist-pattern에 매칭되는 패키지가 .pnpm/node_modules/ 에 올라감
hoist=true
```

`hoist=false`를 설정하면 `hoist-pattern`에 무엇을 써도 무시된다. hoisting 자체가 꺼져있기 때문이다.

### `hoist-pattern` (기본값: `['*']`)

hoisting이 켜져있을 때, 어떤 패키지를 `.pnpm/node_modules/`에 올릴지 필터링하는 glob 패턴이다.

```ini
# 전부 hoisting (기본값)
# .pnpm/node_modules/ 에 모든 패키지의 symlink가 생김
hoist-pattern[]=*

# storybook 관련 패키지만 hoisting
# 나머지 패키지는 격리 상태 유지
hoist-pattern[]=storybook
hoist-pattern[]=@storybook/*

# 여러 도구가 필요한 경우 추가
hoist-pattern[]=storybook
hoist-pattern[]=@storybook/*
hoist-pattern[]=prisma
hoist-pattern[]=@prisma/*
```

`hoist-pattern`을 하나라도 명시하면 기본값 `['*']`가 **덮어씌워진다**. 명시한 패키지만 hoisting되고 나머지는 격리 상태를 유지한다.

이것이 `hoist=false`의 실질적 대안이다. 완전 격리가 목표라면 `hoist=false`보다 `hoist-pattern`으로 예외를 허용하는 방식이 실용적이다.

### `public-hoist-pattern` (기본값: `['*eslint*', '*prettier*']`)

`.pnpm/node_modules/`가 아닌 **프로젝트 루트의 `node_modules/`** 에 패키지를 올려놓는 설정이다.

```
node_modules/                              ← public-hoist-pattern이 올리는 곳
├── .pnpm/
│   └── node_modules/                      ← hoist-pattern이 올리는 곳
...
```

이 두 위치는 용도가 다르다:

| 설정 | 올리는 위치 | 효과 |
|------|------------|------|
| `hoist-pattern` | `.pnpm/node_modules/` | `.pnpm` 가상 스토어 안의 패키지들이 서로를 찾을 수 있게 됨 |
| `public-hoist-pattern` | 루트 `node_modules/` | 프로젝트 소스 코드에서 `package.json`에 선언하지 않은 패키지도 import 가능 |

ESLint 같은 도구가 `public-hoist-pattern`의 기본값에 포함된 이유: ESLint는 플러그인을 이름으로 resolve하는데, 프로젝트 루트에서 접근 가능해야 작동하기 때문이다.

Storybook 문제에 `public-hoist-pattern`이 효과 없는 이유: storybook CLI가 `@storybook/react-vite`를 import하는 위치가 `.pnpm` 가상 스토어 안쪽이다. 루트 `node_modules/`에 올려놔도 거기서는 안 보인다.

```
public-hoist-pattern[]=@storybook/* 의 효과:
  루트 node_modules/@storybook/react-vite    → ✅ 생김
  .pnpm/node_modules/@storybook/react-vite   → ❌ 여전히 없음
  → storybook CLI는 .pnpm 내부에서 실행되므로 루트를 보지 않음 → 실패
```

### `shamefully-hoist` (기본값: `false`)

`true`로 설정하면 모든 의존성을 루트 `node_modules/`에 flat하게 설치한다. npm과 동일한 구조가 되며 phantom dependency 문제가 다시 발생한다.

```ini
# npm처럼 동작 — 모든 격리 해제
shamefully-hoist=true

# pnpm 기본 격리 유지 (권장)
shamefully-hoist=false
```

"shamefully(부끄럽게)"라는 이름이 붙은 이유: pnpm의 핵심 설계 원칙(격리)을 포기하는 옵션이므로. 호환성 문제 때문에 어쩔 수 없이 쓸 때만 사용한다.

### 설정 간 관계 정리

```
shamefully-hoist=true
  → 모든 패키지가 루트 node_modules/ 에 flat하게 설치됨
  → npm과 동일한 동작
  → hoist, hoist-pattern 설정 무시됨
  → phantom dependency 허용 (비권장)

shamefully-hoist=false (기본값)
  ├── hoist=true (기본값)
  │   └── hoist-pattern에 매칭되는 패키지가 .pnpm/node_modules/ 에 올라감
  │       ├── hoist-pattern[]=*    (기본값) → 모든 패키지 hoisting
  │       └── hoist-pattern[]=foo           → foo만 hoisting, 나머지 격리 ★
  └── hoist=false
      └── .pnpm/node_modules/ 완전히 비어있음
      └── hoist-pattern 무시됨

public-hoist-pattern
  → 위 설정과 독립적으로 작동
  → 루트 node_modules/ 에만 영향
  → .pnpm 내부 resolve에는 영향 없음
```

## 이 프로젝트의 해결

### 원래 설정 (문제 발생)

```ini
hoist=false
shamefully-hoist=false
```

모든 hoisting이 꺼져있어 `.pnpm/node_modules/`가 비어있었다. `storybook`이 `@storybook/react-vite`를 찾을 수 없었다.

### 변경된 설정

```ini
hoist-pattern[]=storybook
hoist-pattern[]=@storybook/*
shamefully-hoist=false
```

변경 포인트:

1. **`hoist=false` 제거** → `hoist`가 기본값 `true`로 복원됨
2. **`hoist-pattern`에 storybook만 명시** → 기본값 `['*']`(전부 hoisting)를 덮어씀. storybook 패키지만 `.pnpm/node_modules/`에 올라가고 나머지는 격리 상태 유지
3. **`shamefully-hoist=false` 유지** → 루트 `node_modules/`는 여전히 pnpm 방식 유지

이 설정으로 `hoist=false`와 거의 동일한 격리 수준을 유지하면서, storybook 패키지 간 resolve 문제만 해결할 수 있다.

### 시도했으나 효과 없었던 방법

| 방법 | 결과 | 이유 |
|------|------|------|
| `hoist=false` + `public-hoist-pattern[]=@storybook/*` | ❌ | `public-hoist-pattern`은 루트 `node_modules/`에만 영향. `.pnpm` 내부 resolve에 효과 없음 |
| `hoist=false` + `public-hoist-pattern[]=storybook` | ❌ | 동일. `hoist=false`가 `.pnpm/node_modules/` hoisting을 완전 차단 |

## 변경 후 필수 작업

```bash
rm -rf node_modules apps/*/node_modules packages/*/node_modules
pnpm install
```

`.npmrc`의 hoist 설정은 lockfile이 아닌 설치 레이아웃에 영향을 주므로 `node_modules`를 완전히 재생성해야 한다. lockfile(`pnpm-lock.yaml`)은 변경되지 않는다.

## 같은 문제가 발생하는 다른 도구들

Storybook과 같은 패턴(CLI가 런타임에 plugin/framework 패키지를 dynamic import)을 사용하는 도구에서 동일한 문제가 발생할 수 있다:

- **Prisma**: `prisma` CLI가 `@prisma/client`를 resolve
- **Playwright**: `@playwright/test`가 browser 패키지를 resolve
- **Capacitor**: `@capacitor/cli`가 플랫폼 패키지를 resolve

이 경우 해당 패키지도 `hoist-pattern`에 추가하면 된다:

```ini
hoist-pattern[]=storybook
hoist-pattern[]=@storybook/*
hoist-pattern[]=prisma
hoist-pattern[]=@prisma/*
```

## 참고 링크

- [pnpm .npmrc 설정 문서](https://pnpm.io/npmrc#hoist)
- [pnpm node_modules 구조 설명](https://pnpm.io/symlinked-node-modules-structure)
- [pnpm FAQ: phantom dependencies](https://pnpm.io/faq#pnpm-does-not-work-with-your-project-here)
