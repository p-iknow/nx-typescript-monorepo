import { noDependencies, sameTag, SheriffConfig } from '@softarc/sheriff-core'

export const config: SheriffConfig = {
  enableBarrelLess: true,

  entryPoints: {
    'app-a': './apps/app-a/src/router.tsx',
    'app-b': './apps/app-b/src/router.tsx',
  },

  modules: {
    'apps/<app>/src/screens': 'app:<app>',
    'apps/<app>/src/routes': 'app:<app>',
    'packages/shared/src': 'lib:shared',
    'packages/base-ui/src': 'lib:base-ui',
  },

  depRules: {
    'app:*': [sameTag, 'lib:shared', 'lib:base-ui'],
    'lib:shared': noDependencies,
    'lib:base-ui': noDependencies,
    root: ['app:app-a', 'app:app-b', 'lib:shared', 'lib:base-ui', 'noTag'],
    noTag: ['noTag', 'lib:shared', 'lib:base-ui'],
  },
}
