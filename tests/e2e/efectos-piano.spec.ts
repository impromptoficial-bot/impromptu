import { expect, test } from '@playwright/test';

/** Editor de efectos del piano: estilos de un toque, barras de luz y polvo, y estilos propios. */
test('estilos del piano: elegir, ajustar, guardar el propio y borrarlo', async ({ page }, info) => {
  test.skip(info.project.name === 'celular', 'Ajustes del estudio de escritorio');
  test.setTimeout(240_000);
  await page.goto('/estudio?instrumento=piano');
  await page
    .getByRole('button', { name: /2\.000 notas/ })
    .first()
    .click();
  await expect(page.getByRole('button', { name: /Reproducir/ }).first()).toBeEnabled({
    timeout: 30_000,
  });
  const ajustes = page.getByRole('complementary', { name: 'Ajustes del visualizador' });
  const cabecera = ajustes.getByRole('button', { name: /^Estilos/ });
  await expect(cabecera).toContainText('Ámbar');
  await cabecera.click();
  const listos = ajustes.getByRole('group', { name: 'Estilos listos' });
  await expect(listos.getByRole('button', { name: 'Ámbar' })).toHaveAttribute(
    'aria-pressed',
    'true',
  );
  await listos.getByRole('button', { name: 'Neón rosa' }).click();
  await expect(cabecera).toContainText('Neón rosa');
  await page.getByRole('button', { name: 'Reproducir', exact: true }).click();
  await page.waitForTimeout(2500);
  await page.screenshot({ path: 'test-results/capturas/efectos-piano-estilos.png' });

  // Mover una barra lo vuelve un estilo a tu gusto, que se puede guardar.
  await ajustes.getByRole('button', { name: /^Efectos/ }).click();
  const resplandor = ajustes.getByRole('slider', { name: 'Resplandor' });
  await resplandor.focus();
  await page.keyboard.press('Home');
  await expect(cabecera).toContainText('A tu gusto');
  await expect(ajustes.getByRole('button', { name: /^Efectos/ })).toContainText('Sin resplandor');
  await expect(ajustes.getByRole('slider', { name: 'Remolino' })).toBeVisible();
  await ajustes.getByLabel('Guardar el de ahora como').fill('Rosa suave');
  await ajustes.getByRole('button', { name: 'Guardar', exact: true }).click();
  await expect(cabecera).toContainText('Rosa suave');
  await listos.getByRole('button', { name: 'Oro' }).click();
  await expect(cabecera).toContainText('Oro');

  // Sigue ahí al recargar, se vuelve a poner y se borra.
  await page.reload();
  const propios = ajustes.getByRole('list', { name: 'Mis estilos' });
  await propios.getByRole('button', { name: 'Rosa suave', exact: true }).click();
  await expect(cabecera).toContainText('Rosa suave');
  await ajustes.screenshot({ path: 'test-results/capturas/efectos-piano-panel.png' });
  await propios.getByRole('button', { name: 'Borrar el estilo Rosa suave' }).click();
  await expect(propios).toHaveCount(0);
});
