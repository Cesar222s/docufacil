import type { PdfFileItem } from '~/types/pdf'

export function usePdfMerge() {
  const files = ref<PdfFileItem[]>([])
  const isBusy = ref(false)
  const errorMessage = ref('')
  const successMessage = ref('')

  async function addFiles(selectedFiles: FileList | readonly File[]): Promise<void> {
    if (isBusy.value) return

    errorMessage.value = ''
    successMessage.value = ''

    const incomingFiles = Array.from(selectedFiles)
    if (incomingFiles.length === 0) return

    const invalidFile = incomingFiles.find((file) => !file.name.toLowerCase().endsWith('.pdf'))
    if (invalidFile) {
      errorMessage.value = `"${invalidFile.name}" no parece ser un archivo PDF.`
      return
    }

    isBusy.value = true

    try {
      const { inspectPdf } = await import('~/utils/pdf/inspectPdf.client')
      const inspectedFiles = await Promise.all(
        incomingFiles.map(async (file) => ({
          id: crypto.randomUUID(),
          file,
          pageCount: await inspectPdf(file),
        })),
      )

      files.value = [...files.value, ...inspectedFiles]
    } catch (error) {
      errorMessage.value =
        error instanceof Error
          ? `No se pudo leer uno de los PDF: ${error.message}`
          : 'No se pudo leer uno de los PDF.'
    } finally {
      isBusy.value = false
    }
  }

  function removeFile(id: string): void {
    files.value = files.value.filter((item) => item.id !== id)
    successMessage.value = ''
  }

  function moveFile(index: number, offset: -1 | 1): void {
    const targetIndex = index + offset
    if (targetIndex < 0 || targetIndex >= files.value.length) return

    const reorderedFiles = [...files.value]
    ;[reorderedFiles[index], reorderedFiles[targetIndex]] = [
      reorderedFiles[targetIndex]!,
      reorderedFiles[index]!,
    ]
    files.value = reorderedFiles
    successMessage.value = ''
  }

  async function mergeAndDownload(): Promise<void> {
    if (isBusy.value || files.value.length < 2) return

    isBusy.value = true
    errorMessage.value = ''
    successMessage.value = ''

    try {
      const [{ mergePdfs }, { downloadFile }] = await Promise.all([
        import('~/utils/pdf/mergePdfs'),
        import('~/utils/downloadFile.client'),
      ])
      const pdfBytes = await mergePdfs(files.value.map((item) => item.file))
      downloadFile(
        new Blob([new Uint8Array(pdfBytes)], { type: 'application/pdf' }),
        'docufacil-pdf-unido.pdf',
      )
      successMessage.value = 'Tu PDF se unió y descargó correctamente.'
    } catch (error) {
      errorMessage.value =
        error instanceof Error ? error.message : 'No se pudieron unir los archivos PDF.'
    } finally {
      isBusy.value = false
    }
  }

  async function downloadOriginalsZip(): Promise<void> {
    if (isBusy.value || files.value.length === 0) return

    isBusy.value = true
    errorMessage.value = ''
    successMessage.value = ''

    try {
      const [{ createOriginalsZip }, { downloadFile }] = await Promise.all([
        import('~/utils/pdf/createOriginalsZip'),
        import('~/utils/downloadFile.client'),
      ])
      const zipBlob = await createOriginalsZip(files.value.map((item) => item.file))
      downloadFile(zipBlob, 'docufacil-documentos-originales.zip')
      successMessage.value = 'El archivo ZIP se descargó correctamente.'
    } catch (error) {
      errorMessage.value =
        error instanceof Error ? error.message : 'No se pudo crear el archivo ZIP.'
    } finally {
      isBusy.value = false
    }
  }

  return {
    files,
    isBusy,
    errorMessage,
    successMessage,
    addFiles,
    removeFile,
    moveFile,
    mergeAndDownload,
    downloadOriginalsZip,
  }
}
