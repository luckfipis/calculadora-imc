// ============================================================
// Calculadora de IMC
// ============================================================

/**
 * Tabela de classificação do IMC segundo a OMS.
 * Cada objeto contém:
 *   - max: limite superior da faixa (Infinity para a última)
 *   - label: nome da classificação
 *   - cor: cor CSS usada no resultado
 *   - corMarcador: cor do marcador na barra visual
 *   - classe: classe CSS do ponto na tabela de referência
 */
var faixasIMC = [
  { max: 18.5,     label: "Abaixo do peso",    cor: "#60A5FA", classe: "dot--baixo"  },
  { max: 24.9,     label: "Peso normal ✓",     cor: "#34D399", classe: "dot--normal" },
  { max: 29.9,     label: "Sobrepeso",          cor: "#FBBF24", classe: "dot--sobre"  },
  { max: 34.9,     label: "Obesidade grau I",   cor: "#F97316", classe: "dot--ob1"    },
  { max: 39.9,     label: "Obesidade grau II",  cor: "#EF4444", classe: "dot--ob2"    },
  { max: Infinity, label: "Obesidade grau III", cor: "#991B1B", classe: "dot--ob3"    }
];

/**
 * Retorna a faixa correspondente ao valor de IMC.
 * @param {number} imc
 * @returns {Object} faixa
 */
function obterFaixa(imc) {
  for (var i = 0; i < faixasIMC.length; i++) {
    if (imc < faixasIMC[i].max) {
      return faixasIMC[i];
    }
  }
  // Fallback para a última faixa
  return faixasIMC[faixasIMC.length - 1];
}

/**
 * Converte um valor de IMC em posição percentual para a barra visual.
 * A barra representa IMC de 15 a 45.
 * @param {number} imc
 * @returns {number} porcentagem (0–100)
 */
function imcParaPercentual(imc) {
  var minBarra = 15;
  var maxBarra = 45;
  var pct = ((imc - minBarra) / (maxBarra - minBarra)) * 100;
  // Limita entre 2% e 98% para o marcador não sair da barra
  if (pct < 2)  pct = 2;
  if (pct > 98) pct = 98;
  return pct;
}

/**
 * Destaca a linha correspondente na tabela de referência.
 * @param {string} classeAtiva - classe dot da faixa ativa
 */
function destacarTabelaReferencia(classeAtiva) {
  // Remove destaque de todas as linhas
  var linhas = document.querySelectorAll(".tabela-referencia li");
  for (var i = 0; i < linhas.length; i++) {
    linhas[i].classList.remove("ativa");
  }

  // Adiciona destaque na linha correspondente
  var dots = document.querySelectorAll(".dot");
  for (var j = 0; j < dots.length; j++) {
    if (dots[j].classList.contains(classeAtiva)) {
      dots[j].parentElement.classList.add("ativa");
      break;
    }
  }
}

/**
 * Função principal: chamada ao clicar em "Calcular".
 * Lê os inputs, valida, calcula o IMC e atualiza a interface.
 */
function calcularIMC() {
  // 1. Capturar os valores dos inputs
  var pesoInput   = document.getElementById("peso");
  var alturaInput = document.getElementById("altura");

  var peso   = parseFloat(pesoInput.value);
  var altura = parseFloat(alturaInput.value);

  // 2. Validação dos valores
  if (isNaN(peso) || isNaN(altura) || peso <= 0 || altura <= 0) {
    document.getElementById("valor-imc").textContent     = "—";
    document.getElementById("classificacao").textContent = "Por favor, preencha peso e altura válidos.";
    document.getElementById("classificacao").style.color = "#EF4444";
    document.getElementById("marcador").style.display    = "none";
    return;
  }

  if (altura > 3) {
    document.getElementById("classificacao").textContent = "Altura deve ser em metros (ex: 1.75)";
    document.getElementById("classificacao").style.color = "#EF4444";
    return;
  }

  // 3. Calcular o IMC: peso / (altura * altura)
  var imc = peso / (altura * altura);

  // 4. Identificar a faixa de classificação
  var faixa = obterFaixa(imc);

  // 5. Exibir o valor do IMC (2 casas decimais)
  var elValor = document.getElementById("valor-imc");
  elValor.textContent  = imc.toFixed(2);
  elValor.style.color  = faixa.cor;

  // Animação de pop no número
  elValor.classList.remove("pop");
  // Força o reflow para reiniciar a animação
  void elValor.offsetWidth;
  elValor.classList.add("pop");

  // 6. Exibir a classificação
  var elClass = document.getElementById("classificacao");
  elClass.textContent = faixa.label;
  elClass.style.color = faixa.cor;

  // 7. Atualizar o marcador na barra visual
  var marcador = document.getElementById("marcador");
  marcador.style.display      = "block";
  marcador.style.left         = imcParaPercentual(imc) + "%";
  marcador.style.borderColor  = faixa.cor;
  marcador.style.boxShadow    = "0 0 0 4px " + faixa.cor + "33";

  // 8. Destacar a linha da tabela de referência
  destacarTabelaReferencia(faixa.classe);
}

// Também permite calcular pressionando Enter em qualquer input
document.getElementById("peso").addEventListener("keydown", function(e) {
  if (e.key === "Enter") calcularIMC();
});

document.getElementById("altura").addEventListener("keydown", function(e) {
  if (e.key === "Enter") calcularIMC();
});