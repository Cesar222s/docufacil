import { PDFDocument } from 'pdf-lib'
import { describe, expect, it } from 'vitest'
import { mergePdfs } from '../../utils/pdf/mergePdfs'

async function createPdfFile(name: string, pageCount: number): Promise<File> {
  const document = await PDFDocument.create()
  for (let index = 0; index < pageCount; index += 1) document.addPage()
  return new File([new Uint8Array(await document.save())], name, { type: 'application/pdf' })
}

describe('mergePdfs', () => {
  it('combines pages in the selected file order', async () => {
    const first = await createPdfFile('first.pdf', 1)
    const second = await createPdfFile('second.pdf', 2)

    const result = await mergePdfs([first, second])
    const merged = await PDFDocument.load(result)

    expect(merged.getPageCount()).toBe(3)
  })

  it('requires at least two PDF files', async () => {
    const file = await createPdfFile('only.pdf', 1)

    await expect(mergePdfs([file])).rejects.toThrow(
      'Selecciona al menos dos archivos PDF para unirlos.',
    )
  })
})
