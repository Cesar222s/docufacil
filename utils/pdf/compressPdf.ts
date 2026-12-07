import { PDFDocument } from 'pdf-lib'

export async function compressPdf(file: File): Promise<Uint8Array> {
  const sourceDocument = await PDFDocument.load(await file.arrayBuffer())
  const outputDocument = await PDFDocument.create()
  const pages = await outputDocument.copyPages(
    sourceDocument,
    sourceDocument.getPageIndices(),
  )

  pages.forEach((page) => outputDocument.addPage(page))

  outputDocument.setTitle(sourceDocument.getTitle() || '')
  outputDocument.setAuthor(sourceDocument.getAuthor() || '')
  outputDocument.setSubject(sourceDocument.getSubject() || '')
  const keywords = sourceDocument.getKeywords()
  if (keywords) {
    outputDocument.setKeywords(
      keywords
        .split(',')
        .map((keyword) => keyword.trim())
        .filter(Boolean),
    )
  }

  return outputDocument.save({
    useObjectStreams: true,
    addDefaultPage: false,
  })
}
