import JSZip from 'jszip'

export async function createOriginalsZip(files: readonly File[]): Promise<Blob> {
  if (files.length === 0) {
    throw new Error('Agrega al menos un documento antes de crear el archivo ZIP.')
  }

  const zip = new JSZip()

  files.forEach((file, index) => {
    zip.file(`${index + 1}-${file.name}`, file)
  })

  return zip.generateAsync({ type: 'blob' })
}
