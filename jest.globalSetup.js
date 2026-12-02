// Os testes rodam no fuso de Brasília, para conferir a data civil local perto da meia-noite
// (às 23h30 no Brasil, em UTC já é o dia seguinte).
module.exports = async () => {
  process.env.TZ = 'America/Sao_Paulo';
};
