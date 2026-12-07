export type SinglePdfAction = 'compress' | 'rotate' | 'split'

export function useSinglePdfTool(action: SinglePdfAction) {
  const file = ref<File | null>(null)
  const pageCount = ref(0)
  const rotation = ref<90 | 180 | 270>(90)
  const isBusy = ref(false)
  const errorMessage = ref('')
  const successMessage = ref('')

  async function selectFile(selectedFile: File): Promise<void> {
    errorMessage.value = ''
    successMessage.value = ''

    if (!selectedFile.name.toLowerCase().endsWith('.pdf')) {
      errorMessage.value = `"${selectedFile.name}" no parece ser un archivo PDF.`
      return
    }

    isBusy.value = true

    try {
      const { inspectPdf } = await import('~/utils/pdf/inspectPdf.client')
      file.value = selectedFile
      pageCount.value = await inspectPdf(selectedFile)
    } catch (error) {
      file.value = null
      pageCount.value = 0
      errorMessage.value =
        error instanceof Error
          ? `No se pudo leer el PDF: ${error.message}`
          : 'No se pudo leer el PDF.'
    } finally {
      isBusy.value = false
    }
  }

  async function handleFileInput(event: Event): Promise<void> {
    const input = event.target as HTMLInputElement
    if (input.files?.[0]) await selectFile(input.files[0])
    input.value = ''
  }

  async function processAndDownload(): Promise<void> {
    if (!file.value || isBusy.value) return

    isBusy.value = true
    errorMessage.value = ''
    successMessage.value = ''

    try {
      const [{ downloadFile }] = await Promise.all([import('~/utils/downloadFile.client')])

      if (action === 'compress') {
        const { compressPdf } = await import('~/utils/pdf/compressPdf')
        const bytes = await compressPdf(file.value)
        downloadFile(
          new Blob([new Uint8Array(bytes)], { type: 'application/pdf' }),
          `optimizado-${file.value.name}`,
        )
        successMessage.value = 'El PDF fue optimizado y descargado.'
      } else if (action === 'rotate') {
        const { rotatePdf } = await import('~/utils/pdf/rotatePdf')
        const bytes = await rotatePdf(file.value, rotation.value)
        downloadFile(
          new Blob([new Uint8Array(bytes)], { type: 'application/pdf' }),
          `rotado-${file.value.name}`,
        )
        successMessage.value = 'El PDF fue rotado y descargado.'
      } else {
        const { splitPdfPages } = await import('~/utils/pdf/splitPdf')
        const zipBlob = await splitPdfPages(file.value)
        downloadFile(zipBlob, `paginas-${file.value.name.replace(/\.pdf$/i, '')}.zip`)
        successMessage.value = 'Las páginas fueron separadas y descargadas en ZIP.'
      }
    } catch (error) {
      errorMessage.value =
        error instanceof Error ? error.message : 'No se pudo procesar el archivo PDF.'
    } finally {
      isBusy.value = false
    }
  }

  function clearFile(): void {
    file.value = null
    pageCount.value = 0
    successMessage.value = ''
    errorMessage.value = ''
  }

  return {
    file,
    pageCount,
    rotation,
    isBusy,
    errorMessage,
    successMessage,
    selectFile,
    handleFileInput,
    processAndDownload,
    clearFile,
  }
}
