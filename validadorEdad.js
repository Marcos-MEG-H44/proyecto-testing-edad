function esEdadValida(edad) {
    if (typeof edad !== 'number') return false;
    if (!Number.isInteger(edad)) return false;
    if (edad <= 0) return false;
    if (edad > 120) return false;
    return true;
}
module.exports = esEdadValida;
