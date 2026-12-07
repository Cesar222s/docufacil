import { PDFDocument } from 'pdf-lib'
import { expect, test } from '@playwright/test'

test('homepage shows the PDF merge tool and privacy message', async ({ page }) => {
  await page.goto('/')

  await expect(page).toHaveTitle(/DocuFácil/)
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
    'href',
    'http://localhost:3000/',
  )
  await expect(page.getByRole('heading', { name: /Tus documentos/ })).toBeVisible()
  await expect(page.getByRole('link', { name: /Probar Unir PDF/ })).toBeVisible()
  await expect(page.getByText(/Tus archivos se quedan en tu dispositivo/)).toBeVisible()
})

test('merge page renders the local PDF workflow', async ({ page }) => {
  await page.goto('/herramientas/unir-pdf')

  await expect(page.getByRole('heading', { name: 'Unir archivos PDF' })).toBeVisible()
  await expect(page.getByText('Arrastra tus archivos PDF aquí')).toBeVisible()
})

test('AdSense remains disabled by default', async ({ page }) => {
  await page.goto('/herramientas/unir-pdf')

  await expect(page.locator('.adsbygoogle')).toHaveCount(0)
  await expect(page.locator('script[src*="pagead2.googlesyndication.com"]')).toHaveCount(0)
})

test('tool landing pages render in Spanish', async ({ page }) => {
  const routes = [
    ['/herramientas/comprimir-pdf', 'Comprimir PDF'],
    ['/herramientas/dividir-pdf', 'Dividir PDF'],
    ['/herramientas/rotar-pdf', 'Rotar PDF'],
  ]

  for (const [route, heading] of routes) {
    await page.goto(route!)
    await expect(page.getByRole('heading', { name: heading! })).toBeVisible()
  }
})

test('guide hub and merge guide are accessible', async ({ page }) => {
  await page.goto('/guias')
  await expect(page.getByRole('heading', { name: 'Guías para trabajar con PDF' })).toBeVisible()

  await page.getByRole('link', { name: /Cómo unir archivos PDF/ }).click()
  await expect(page.getByRole('heading', { name: 'Cómo unir archivos PDF' })).toBeVisible()
  await expect(page.getByRole('link', { name: 'Usar Unir PDF' })).toBeVisible()
})

test('legal pages are accessible from the footer', async ({ page }) => {
  await page.goto('/')

  const links = [
    ['Privacidad', 'Aviso de privacidad'],
    ['Términos', 'Términos de uso'],
    ['Cookies', 'Política de cookies'],
  ]

  for (const [linkName, heading] of links) {
    await page.goto('/')
    await page.getByRole('navigation', { name: 'Información legal' })
      .getByRole('link', { name: linkName })
      .click()
    await expect(page.getByRole('heading', { name: heading! })).toBeVisible()
  }
})

test('reads PDFs locally and downloads the merged document', async ({ page }) => {
  const firstPdf = await PDFDocument.create()
  firstPdf.addPage()
  const secondPdf = await PDFDocument.create()
  secondPdf.addPage()
  secondPdf.addPage()

  await page.goto('/herramientas/unir-pdf')
  await page.waitForLoadState('networkidle')
  await page.locator('input[type="file"]').setInputFiles([
    {
      name: 'primero.pdf',
      mimeType: 'application/pdf',
      buffer: Buffer.from(await firstPdf.save()),
    },
    {
      name: 'segundo.pdf',
      mimeType: 'application/pdf',
      buffer: Buffer.from(await secondPdf.save()),
    },
  ])

  await expect(page.getByText('3 páginas')).toBeVisible()
  const downloadPromise = page.waitForEvent('download')
  await page.getByRole('button', { name: 'Unir y descargar PDF' }).click()
  const download = await downloadPromise

  expect(download.suggestedFilename()).toBe('docufacil-pdf-unido.pdf')
})
