import JSZip from 'jszip'
import { PDFDocument } from 'pdf-lib'
import { describe, expect, it } from 'vitest'
import { compressPdf } from '../../utils/pdf/compressPdf'
import { rotatePdf } from '../../utils/pdf/rotatePdf'
import { splitPdfPages } from '../../utils/pdf/splitPdf'

async function createPdfFile(name: string, pageCount = 2): Promise<File> {
  const document = await PDFDocument.create()
  for (let index = 0; index < pageCount; index += 1) {
    document.addPage()
  }
  return new File([new Uint8Array(await document.save())], name, {
    type: 'application/pdf',
  })
}

describe('PDF tools', () => {
  it('optimizes a PDF document', async () => {
    const file = await createPdfFile('documento.pdf')
    const bytes = await compressPdf(file)
    const result = await PDFDocument.load(bytes)

    expect(result.getPageCount()).toBe(2)
  })

  it('adds the requested rotation to every page', async () => {
    const file = await createPdfFile('rotar.pdf')
    const bytes = await rotatePdf(file, 90)
    const result = await PDFDocument.load(bytes)

    expect(result.getPages().every((page) => page.getRotation().angle === 90)).toBe(true)
  })

  it('creates one PDF per page inside a ZIP archive', async () => {
    const file = await createPdfFile('partes.pdf', 3)
    const zipBlob = await splitPdfPages(file)
    const zip = await JSZip.loadAsync(zipBlob)

    expect(Object.keys(zip.files)).toEqual([
      'pagina-1.pdf',
      'pagina-2.pdf',
      'pagina-3.pdf',
    ])

    for (const name of Object.keys(zip.files)) {
      const bytes = await zip.file(name)?.async('uint8array')
      expect(bytes).toBeDefined()
      expect((await PDFDocument.load(bytes!)).getPageCount()).toBe(1)
    }
  })
})
