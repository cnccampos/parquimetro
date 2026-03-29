class Parquimetro {

    calcular(valor) {

        if (valor < 1) {
            return {
                mensagem: "Valor insuficiente",
                tempo: 0,
                troco: 0
            };
        }

        let tempo = 0;
        let valorUsado = 0;

        if (valor >= 3) {
            tempo = 120;
            valorUsado = 3;
        } else if (valor >= 1.75) {
            tempo = 60;
            valorUsado = 1.75;
        } else {
            tempo = 30;
            valorUsado = 1;
        }

        const troco = valor - valorUsado;

        return {
            mensagem: "Tempo calculado com sucesso",
            tempo: tempo,
            troco: troco
        };
    }
}
const parquimetro = new Parquimetro();

function calcular() {
    const valor = parseFloat(document.getElementById("valor").value);
    const resultado = document.getElementById("resultado");

    if (isNaN(valor)) {
        resultado.textContent = "Digite um valor válido!";
        return;
    }

    const dados = parquimetro.calcular(valor);

    if (dados.tempo === 0) {
        resultado.textContent = dados.mensagem;
        return;
    }

    resultado.textContent = `Tempo: ${dados.tempo} minutos | Troco: R$ ${dados.troco.toFixed(2)}`;
}