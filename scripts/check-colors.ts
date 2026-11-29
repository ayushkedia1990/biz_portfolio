import { readdir, readFile } from 'node:fs/promises'
import { relative } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = fileURLToPath(new URL('../', import.meta.url))
const sourceRoot = new URL('../src/', import.meta.url)
const colorFile = 'src/theme/colors.ts'
const colorPattern = /#[\da-f]{3,8}\b/gi
const colorFunctionPattern = /['"`]\s*rgba\s*\(/i

async function listFiles(directory: URL): Promise<URL[]> {
  const entries = await readdir(directory, { withFileTypes: true })
  const files = await Promise.all(
    entries.map((entry) => {
      const path = new URL(entry.name + (entry.isDirectory() ? '/' : ''), directory)
      return entry.isDirectory() ? listFiles(path) : [path]
    }),
  )
  return files.flat()
}

const files = [
  ...(await listFiles(sourceRoot)),
  new URL('../index.html', import.meta.url),
]
const violations: string[] = []

for (const file of files) {
  const filePath = fileURLToPath(file)
  const relativePath = relative(root, filePath).replaceAll('\\', '/')
  if (relativePath === colorFile) continue
  const contents = await readFile(filePath, 'utf8')
  if (colorPattern.test(contents)) {
    violations.push(`${relativePath}: contains a hexadecimal color literal`)
  }
  colorPattern.lastIndex = 0
  if (colorFunctionPattern.test(contents)) {
    violations.push(`${relativePath}: use the theme alpha() helper instead of rgba()`)
  }
}

if (violations.length) {
  console.error(violations.join('\n'))
  process.exitCode = 1
} else {
  console.log('Color guard passed: all hex color literals live in src/theme/colors.ts.')
}
