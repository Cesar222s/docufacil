import workerUrl from 'pdfjs-dist/build/pdf.worker.min.mjs?url'
import * as pdfjs from 'pdfjs-dist'

pdfjs.GlobalWorkerOptions.workerSrc = workerUrl

export async function inspectPdf(file: File): Promise<number> {
  const loadingTask = pdfjs.getDocument({
    data: await file.arrayBuffer(),
  })

  try {
    const document = await loadingTask.promise
    return document.numPages
  } finally {
    await loadingTask.destroy()
  }
}
