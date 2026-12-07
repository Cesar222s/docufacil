import JSZip from 'jszip'
import { describe, expect, it } from 'vitest'
import { createOriginalsZip } from '../../utils/pdf/createOriginalsZip'

describe('createOriginalsZip', () => {
  it('stores every selected file in the generated archive', async () => {
    const file = new File(['document content'], 'document.pdf', {
      type: 'application/pdf',
    })

    const archive = await createOriginalsZip([file])
    const zip = await JSZip.loadAsync(archive)
    const archivedFile = zip.file('1-document.pdf')

    expect(archivedFile).not.toBeNull()
    await expect(archivedFile?.async('string')).resolves.toBe('document content')
  })

  it('requires at least one file', async () => {
    await expect(createOriginalsZip([])).rejects.toThrow(
      'Agrega al menos un documento antes de crear el archivo ZIP.',
    )
  })
})
