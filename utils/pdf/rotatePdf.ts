import { PDFDocument, degrees } from 'pdf-lib'

export async function rotatePdf(
  file: File,
  rotation: 90 | 180 | 270,
): Promise<Uint8Array> {
  const document = await PDFDocument.load(await file.arrayBuffer())

  document.getPages().forEach((page) => {
    page.setRotation(degrees((page.getRotation().angle + rotation) % 360))
  })

  return document.save({ useObjectStreams: true })
}
