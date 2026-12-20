import "server-only"
import { createCipheriv, createDecipheriv, randomBytes } from "node:crypto"
import type { note } from "@/drizzle/schema"

type NoteRow = typeof note.$inferSelect

const ALGORITHM = "aes-256-gcm"
const IV_LENGTH = 12
const VERSION = "v1"

let cachedKey: Buffer | null = null

function getKey(): Buffer {
 if (cachedKey) return cachedKey

 const raw = process.env.ENCRYPTION_KEY

 if (!raw) {
  throw new Error("ENCRYPTION_KEY is missing")
 }

 const key = Buffer.from(raw, "base64")

 if (key.length !== 32) {
  throw new Error("ENCRYPTION_KEY must be 32 bytes, base64-encoded")
 }

 cachedKey = key

 return key
}

function encrypt(plaintext: string): string {
 const iv = randomBytes(IV_LENGTH)
 const cipher = createCipheriv(ALGORITHM, getKey(), iv)

 const ciphertext = Buffer.concat([
  cipher.update(plaintext, "utf8"),
  cipher.final()
 ])

 const tag = cipher.getAuthTag()

 return [VERSION, iv.toString("base64"), tag.toString("base64"), ciphertext.toString("base64")].join(":")
}

function decrypt(payload: string): string {
 const parts = payload?.split(":")

 if (!parts || parts.length !== 4 || parts[0] !== VERSION) {
  return payload
 }

 const [, ivB64, tagB64, dataB64] = parts
 const decipher = createDecipheriv(ALGORITHM, getKey(), Buffer.from(ivB64, "base64"))

 decipher.setAuthTag(Buffer.from(tagB64, "base64"))

 return Buffer.concat([
  decipher.update(Buffer.from(dataB64, "base64")),
  decipher.final()
 ]).toString("utf8")
}

export function encryptNote(
 data: {
  title: string
  description?: string | null
 }
) {
 return {
  title: encrypt(data.title),
  description: encrypt(data.description ?? "")
 }
}

export function decryptNote<T extends Pick<NoteRow, "title" | "description">>(row: T): T {
 return {
  ...row,
  title: decrypt(row.title),
  description: row.description ? decrypt(row.description) : ""
 }
}