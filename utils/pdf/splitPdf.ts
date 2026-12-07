import { PDFDocument } from 'pdf-lib'
import JSZip from 'jszip'

export async function splitPdfPages(file: File): Promise<Blob> {
  const sourceDocument = await PDFDocument.load(await file.arrayBuffer())
  const zip = new JSZip()

  for (const [index, pageIndex] of sourceDocument.getPageIndices().entries()) {
    const outputDocument = await PDFDocument.create()
    const [page] = await outputDocument.copyPages(sourceDocument, [pageIndex])
    outputDocument.addPage(page)
    const pdfBytes = await outputDocument.save({ useObjectStreams: true })
    zip.file(`pagina-${index + 1}.pdf`, pdfBytes)
  }

  return zip.generateAsync({ type: 'blob' })
}
