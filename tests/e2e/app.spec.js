import { test, expect } from '@playwright/test'

async function loginDemo(page) {
  await page.goto('/login')
  await page.getByLabel('Usuario').fill('@juanflores29776')
  await page.getByRole('textbox', { name: 'Contraseña' }).fill('PatoFeliz12@')
  await page.getByRole('button', { name: /Ingresar/ }).click()
  await expect(page).toHaveURL(/\/inicio$/)
}

test('onboarding permite avanzar y llegar al login', async ({ page }) => {
  await page.goto('/')
  await expect(page.getByRole('heading', { name: /Todo lo rico/ })).toBeVisible()
  await page.getByRole('button', { name: 'Continuar' }).click()
  await expect(page.getByRole('heading', { name: /Tu próxima comida/ })).toBeVisible()
  await page.getByRole('button', { name: 'Saltar' }).click()
  await expect(page.getByRole('heading', { name: 'Iniciá sesión' })).toBeVisible()
})

test('las rutas privadas redirigen al login', async ({ page }) => {
  await page.goto('/inicio')
  await expect(page).toHaveURL(/\/login$/)
})

test('login demo y buscador encuentran locales', async ({ page }) => {
  await loginDemo(page)
  const search = page.getByRole('textbox', { name: 'Buscar locales y productos' })
  await search.fill('La Bonanza')
  await expect(page.getByText('La Bonanza Restaurante')).toBeVisible()
  await search.fill('local inexistente xyz')
  await expect(page.getByText('No encontramos locales')).toBeVisible()
  await page.getByRole('button', { name: 'Borrar búsqueda' }).click()
  await expect(page.getByText('Promociones destacadas')).toBeVisible()
})

test('favoritos se guardan y aparecen en su sección', async ({ page }) => {
  await loginDemo(page)
  const laBonanzaCard = page.locator('.restaurant-card').filter({ hasText: 'La Bonanza Restaurante' }).first()
  await laBonanzaCard.getByRole('button', { name: 'Agregar a favoritos' }).click()
  await page.getByRole('button', { name: 'Favoritos' }).click()
  await page.getByRole('button', { name: /Locales favoritos/ }).click()
  await expect(page.locator('.restaurant-card').filter({ hasText: 'La Bonanza Restaurante' })).toBeVisible()
})

test('comunidad permite publicar, dar me gusta y comentar', async ({ page }) => {
  await loginDemo(page)
  await page.getByRole('button', { name: 'Comunidad' }).click()
  await page.getByRole('button', { name: 'Crear publicación' }).click()
  await page.getByPlaceholder('¿Qué te pareció la comida o el lugar?').fill('Prueba automatizada de MUNDI')
  await page.getByRole('button', { name: 'Publicar experiencia' }).click()
  await expect(page.getByText('Prueba automatizada de MUNDI')).toBeVisible()
  await page.getByRole('button', { name: 'Me gusta' }).first().click()
  await expect(page.getByRole('button', { name: 'Me gusta' }).first()).toHaveClass(/liked/)
  await page.getByRole('button', { name: 'Comentar' }).first().click()
  await page.getByPlaceholder('Escribí un comentario...').first().fill('Comentario de prueba')
  await page.getByRole('button', { name: 'Enviar comentario' }).first().click()
  await expect(page.getByText('Comentario de prueba')).toBeVisible()
})

test('mapa abre filtros de categoría', async ({ page }) => {
  await loginDemo(page)
  await page.getByRole('button', { name: 'Mapa' }).click()
  await expect(page.getByTitle('Mapa completo de Perico, Jujuy')).toBeVisible()
  await page.getByRole('button', { name: 'Categorías' }).click()
  await expect(page.getByRole('button', { name: 'Hamburguesas', exact: true })).toBeVisible()
})

test('perfil permite editar y cerrar sesión', async ({ page }) => {
  await loginDemo(page)
  await page.getByRole('button', { name: 'Perfil' }).click()
  await page.getByRole('button', { name: /Editar/ }).click()
  await page.getByLabel('Nombre visible').fill('Usuario de prueba')
  await page.getByRole('button', { name: 'Guardar cambios' }).click()
  await expect(page.getByRole('heading', { name: 'Usuario de prueba' })).toBeVisible()
  await page.getByRole('button', { name: 'Configuración' }).click()
  await page.getByRole('button', { name: /Cerrar sesión/ }).click()
  await expect(page).toHaveURL(/\/login$/)
})

test('vista móvil no genera desbordamiento horizontal en inicio', async ({ page }, testInfo) => {
  await loginDemo(page)
  const dimensions = await page.evaluate(() => ({
    viewport: document.documentElement.clientWidth,
    content: document.documentElement.scrollWidth,
  }))
  expect(dimensions.content).toBeLessThanOrEqual(dimensions.viewport + 1)
  await page.screenshot({ path: `test-results/screenshots/${testInfo.project.name}-inicio.png`, fullPage: true })
})
