import { readdirSync, readFileSync } from 'node:fs'
import { spawnSync } from 'node:child_process'
import { join } from 'node:path'
function check(dir) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const file = join(dir, entry.name)
    if (entry.isDirectory()) check(file)
    else if (file.endsWith('.js') || file.endsWith('.vue')) {
      const source = readFileSync(file, 'utf8')
      const script = file.endsWith('.vue') ? source.match(/<script[^>]*>([\s\S]*?)<\/script>/)?.[1] : source
      if (!script) continue
      const result = spawnSync(process.execPath, ['--input-type=module', '--check'], { input: script, encoding: 'utf8' })
      if (result.status !== 0) throw new Error(file + ': ' + result.stderr)
      console.log('OK ' + file)
    }
  }
}
check('src')
check('tests')
