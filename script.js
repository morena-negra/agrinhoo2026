function calcularEconomia() {
    // Pega o valor digitado pelo usuário
    const area = document.getElementById('area').value;
    const resultadoDiv = document.getElementById('resultado');
    const textoResultado = document.getElementById('texto-resultado');

    // Validação simples para garantir que o usuário digitou um número válido
    if (area === '' || area <= 0) {
        alert('Por favor, insira um tamanho de área válido maior que zero.');
        return;
    }

    /* Cálculo simulado baseado em estimativas médias:
       - Um sistema comum gasta cerca de 10 litros por m² por dia.
       - O gotejamento economiza cerca de 40% a 50% disso (aproximadamente 4.5 litros salvos por m²/dia).
    */
    const economiaDiaria = area * 4.5;
    const economiaMensal = economiaDiaria * 30;

    // Formata os números para ficarem mais fáceis de ler
    const diariaFormatada = economiaDiaria.toLocaleString('pt-BR');
    const mensalFormatada = economiaMensal.toLocaleString('pt-BR');

    // Insere o texto explicativo no HTML
    textoResultado.innerHTML = `
        Adotando o sistema de <strong>Irrigação por Gotejamento</strong> em uma área de <strong>${area} m²</strong>, 
        você economizará aproximadamente <strong>${diariaFormatada} litros</strong> de água por dia!<br><br>
        Isso equivale a uma economia de cerca de <strong>${mensalFormatada} litros de água por mês</strong>. 
        É o Agro Forte produzindo mais com menos recursos!
    `;

    // Mostra a caixinha de resultado removendo a classe 'hidden'
    resultadoDiv.classList.remove('hidden');
}