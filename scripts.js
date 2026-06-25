// Calcular o tempo e o troco
class Parquimetro {
    constructor() {
        // Regras
        this.tempo120 = 3.00;
        this.tempo60 = 1.75;
        this.tempo30 = 1.00;
    }

    calcularTempo(valor) {
        // Menor que R$ 1,00
        if (valor < this.tempo30) {
            return { erro: true, mensagem: "Valor insuficiente! O mínimo é R$ 1,00." };
        }

        let tempoObtido = "";
        let troco = 0;

        // Verifica qual a faixa de valor se encaixa melhor
        if (valor >= this.tempo120) {
            tempoObtido = "120 min";
            troco = valor - this.tempo120;
        } else if (valor >= this.tempo60) {
            tempoObtido = "60 min";
            troco = valor - this.tempo60;
        } else {
            tempoObtido = "30 min";
            troco = valor - this.tempo30;
        }

        // Retorna um objeto limpo com os resultados obtidos
        // NOTA: Mantemos como número/string com ponto aqui para a lógica funcionar perfeitamente
        return {
            erro: false,
            tempo: tempoObtido,
            troco: troco.toFixed(2)
        };
    }
}

// Gerenciar a tela
class InterfaceUsuario {
    constructor() {
        this.parquimetro = new Parquimetro();

        // Mapeia os elementos do HTML para o JavaScript
        this.btnCalcular = document.getElementById("btnCalcular");
        this.inputValor = document.getElementById("valorInserido");
        this.msgInicial = document.getElementById("mensagemInicial");
        this.resultadoDiv = document.getElementById("resultado");
        this.tempoText = document.getElementById("tempoText");
        this.trocoContainer = document.getElementById("trocoContainer");
        this.trocoText = document.getElementById("trocoText");
        this.erroText = document.getElementById("erroText");

        // Liga o clique do botão à função de execução
        this.btnCalcular.addEventListener("click", () => this.processarFormulario());
    }

    processarFormulario() {
        const valorDigitado = parseFloat(this.inputValor.value);

        if (isNaN(valorDigitado) || valorDigitado <= 0) {
            this.mostrarErro("Insira um valor válido");
            return;
        }

        // Executa o cálculo através da classe do Parquimetro
        const resultado = this.parquimetro.calcularTempo(valorDigitado);

        if (resultado.erro) {
            this.mostrarErro(resultado.mensagem);
        } else {
            this.mostrarSucesso(resultado.tempo, resultado.troco);
        }
    }

    mostrarErro(mensagem) {
        this.msgInicial.classList.add("escondido");
        this.resultadoDiv.classList.add("escondido");
        this.erroText.textContent = mensagem;
        this.erroText.classList.remove("escondido");
    }

    mostrarSucesso(tempo, troco) {
        this.msgInicial.classList.add("escondido");
        this.erroText.classList.add("escondido");

        this.tempoText.textContent = tempo;

        // Converte o troco de texto para número para fazer a validação e formatação
        const valorTrocoNum = parseFloat(troco);

        // Só exibe a linha do troco se ele for maior que zero
        if (valorTrocoNum > 0) {
            // Transforma o ponto em vírgula no padrão brasileiro
            this.trocoText.textContent = valorTrocoNum.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
            this.trocoContainer.classList.remove("escondido");
        } else {
            this.trocoContainer.classList.add("escondido");
        }

        this.resultadoDiv.classList.remove("escondido");
    }
}

// Inicia o app assim que o HTML carregar completamente
document.addEventListener("DOMContentLoaded", () => {
    new InterfaceUsuario();
});