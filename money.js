export const money = n => '$ ' + n.toLocaleString('es-AR')
export const amount = text => Number(text.replace(/\D/g, ''))
