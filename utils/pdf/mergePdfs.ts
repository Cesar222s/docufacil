import { PDFDocument } from 'pdf-lib'

export async function mergePdfs(files: readonly File[]): Promise<Uint8Array> {
  if (files.length < 2) {
    throw new Error('Selecciona al menos dos archivos PDF para unirlos.')
  }

  const mergedDocument = await PDFDocument.create()

  for (const file of files) {
    const sourceDocument = await PDFDocument.load(await file.arrayBuffer())
    const copiedPages = await mergedDocument.copyPages(
      sourceDocument,
      sourceDocument.getPageIndices(),
    )

    for (const page of copiedPages) {
      mergedDocument.addPage(page)
    }
  }

  return mergedDocument.save()
}
