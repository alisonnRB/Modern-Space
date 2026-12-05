const brl = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" });

export const formatPrice = (value) => brl.format(value);

export const finalPrice = ({ price, desconto }) => price * (1 - desconto);

export const productHref = ({ nome }) => `/produto/${encodeURIComponent(nome)}`;
