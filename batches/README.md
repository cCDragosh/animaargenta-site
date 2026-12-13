# Fábrica de lotes NFT

1. Copiar `example.batch.json` y completar únicamente datos verificados.
2. Guardar anverso y reverso en `batches/assets/<slug>/`.
3. Crear una vista previa sin modificar la web:

   `npm run nft:preview -- batches/<lote>.batch.json`

4. Revisar `batch-preview/<batch_id>/` visualmente y revisar `stellar-plan.json`.
5. Generar XDR sin firmar, válidos durante 24 horas:

   `npm run nft:preview -- batches/<lote>.batch.json --xdr`

6. Revisar `transaction-review.json`. Debe mostrar las cuentas correctas, trustlines con límite `1`, una autorización y un pago de `1` por pieza, sin ninguna operación inesperada.

7. Solo después de aprobación explícita, cambiar `approved` a `true` y aplicar los archivos:

   `npm run nft:apply -- batches/<lote>.batch.json`

La herramienta nunca firma ni envía transacciones. `--apply` solo puede crear fichas NFT y actualizar `data/nfts.json`, `.well-known/stellar.toml` y `sitemap.xml`.

La cuenta emisora permanece operativa para autorizar futuras transferencias. El generador publica cada pieza como edición declarada 1/1, sin afirmar que la oferta esté bloqueada técnicamente. Ejecutar `npm run verify:stellar-policy` antes de publicar.

