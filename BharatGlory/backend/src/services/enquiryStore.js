import { randomBytes, randomUUID } from 'node:crypto'
import { mkdir, readFile, rename, writeFile } from 'node:fs/promises'
import path from 'node:path'

function buildReferenceCode() {
  return `BG-${randomBytes(3).toString('hex').toUpperCase()}`
}

export function createEnquiryStore(filePath) {
  let writeChain = Promise.resolve()

  async function readAll() {
    try {
      const content = await readFile(filePath, 'utf8')
      const parsed = JSON.parse(content)
      return Array.isArray(parsed) ? parsed : []
    } catch (error) {
      if (error.code === 'ENOENT') {
        return []
      }
      throw error
    }
  }

  async function persistAll(enquiries) {
    await mkdir(path.dirname(filePath), { recursive: true })
    const tempFile = `${filePath}.${process.pid}.${Date.now()}.tmp`
    await writeFile(tempFile, JSON.stringify(enquiries, null, 2), 'utf8')
    await rename(tempFile, filePath)
  }

  return {
    async listEnquiries() {
      return readAll()
    },

    async saveEnquiry(data) {
      const record = {
        id: randomUUID(),
        referenceCode: buildReferenceCode(),
        createdAt: new Date().toISOString(),
        ...data,
      }

      const task = writeChain.then(async () => {
        const existing = await readAll()
        existing.push(record)
        await persistAll(existing)
        return record
      })

      writeChain = task.catch(() => {})
      return task
    },
  }
}
