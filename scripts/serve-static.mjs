import http from 'node:http'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const outDir = path.resolve(__dirname, '..', 'out')
const port = Number(process.env.PORT || 4173)

const mimeTypes = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.woff2': 'font/woff2',
  '.woff': 'font/woff',
  '.ico': 'image/x-icon',
}

function resolveFilePath(urlPathname) {
  const decoded = decodeURIComponent(urlPathname)
  const safePath = path.normalize(decoded).replace(/^(\.\.[/\\])+/, '')
  const candidate = path.join(outDir, safePath)

  if (!candidate.startsWith(outDir)) {
    return null
  }

  if (fs.existsSync(candidate) && fs.statSync(candidate).isFile()) {
    return candidate
  }

  const indexCandidate = path.join(candidate, 'index.html')
  if (fs.existsSync(indexCandidate) && fs.statSync(indexCandidate).isFile()) {
    return indexCandidate
  }

  const htmlCandidate = `${candidate.replace(/[/\\]$/, '')}.html`
  if (fs.existsSync(htmlCandidate) && fs.statSync(htmlCandidate).isFile()) {
    return htmlCandidate
  }

  return null
}

const server = http.createServer((req, res) => {
  const requestUrl = new URL(req.url || '/', `http://127.0.0.1:${port}`)
  const filePath = resolveFilePath(requestUrl.pathname)

  if (!filePath) {
    const notFoundPath = path.join(outDir, '404.html')
    res.statusCode = 404
    res.setHeader('Content-Type', 'text/html; charset=utf-8')
    if (fs.existsSync(notFoundPath)) {
      fs.createReadStream(notFoundPath).pipe(res)
    } else {
      res.end('404 Not Found')
    }
    return
  }

  const ext = path.extname(filePath).toLowerCase()
  res.statusCode = 200
  res.setHeader('Content-Type', mimeTypes[ext] || 'application/octet-stream')
  fs.createReadStream(filePath).pipe(res)
})

server.listen(port, '127.0.0.1', () => {
  console.log(`Serving static export from ${outDir} at http://127.0.0.1:${port}`)
})