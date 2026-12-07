import { Linter } from 'eslint'
import typegen from 'eslint-typegen'

import promise from '../src'

const configs = (await promise({
  enable: {
    tailwindcss: true,
    vue: true
  }
})) as Linter.Config[]

typegen(configs, { dtsPath: 'src/typegen.d.ts' })
