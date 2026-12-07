import { isPackageExists } from 'local-pkg'

import importX from './configs/import-x'
import javascript from './configs/javascript'
import regexp from './configs/regexp'
import simpleImportSort from './configs/simple-import-sort'
import unicorn from './configs/unicorn'
import yml from './configs/yml'
import { GLOBS_EXCLUDES } from './globs'
import type { ConfigContext, FlatConfigItem, OptionsConfig } from './types'
import { resolveProjectEsYear } from './utils'

export default async function promise(options: OptionsConfig = {}): Promise<FlatConfigItem[]> {
  const { enable = {}, ignores: userIgnores = [], rules } = options
  const {
    prettier: enablePrettier = true,
    tailwindcss: enableTailwindcss = isPackageExists('tailwindcss'),
    ts: enableTs = isPackageExists('typescript'),
    vue: enableVue = isPackageExists('vue') || isPackageExists('nuxt')
  } = enable

  const ctx: ConfigContext = { esYear: resolveProjectEsYear(), ts: enableTs }
  const configs = [javascript(ctx), importX(ctx), unicorn(ctx), yml(ctx), regexp(ctx), simpleImportSort(ctx)]

  if (enableTailwindcss) {
    const { default: tailwindcss } = await import('./configs/tailwindcss')
    configs.push(tailwindcss(ctx))
  }

  if (enableTs) {
    const { default: typescript } = await import('./configs/typescript')
    configs.push(typescript(ctx))
  }

  if (enableVue) {
    const { default: vue } = await import('./configs/vue')
    configs.push(vue(ctx))
  }

  if (enablePrettier) {
    const { default: prettier } = await import('./configs/prettier')
    configs.push(prettier(enablePrettier === true ? {} : enablePrettier))
  }

  if (rules) {
    configs.push({ name: 'overrides', rules })
  }

  configs.push({ ignores: [...GLOBS_EXCLUDES, ...userIgnores], name: 'ignores' })
  return configs
}
