const quoteForm = document.querySelector("#quoteForm");

quoteForm?.addEventListener("submit", (event) => {
  event.preventDefault();

  const productType = document.querySelector("#productType").value;
  const productUse = document.querySelector("#productUse").value;
  const productDetail = document.querySelector("#productDetail").value.trim();
  const message = [
    "Hola, quiero consultar por Cooldes.",
    `Producto: ${productType}`,
    `Uso: ${productUse}`,
    productDetail ? `Detalle: ${productDetail}` : "Detalle: todavia no lo tengo definido",
  ].join("\n");

  window.open(`https://wa.me/543417189131?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer");
});
