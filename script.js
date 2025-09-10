document.addEventListener('DOMContentLoaded', function () {

    const aumentaFonteBotao = document.getElementById('aumentar-fonte');
    const diminuiFonteBotao = document.getElementById('diminuir-fonte');

    botaoDeAcessibilidade.addEventListener('click', function(){
    botaoDeAcessibilidade.classList.ToggleEvent('rotacao-botao');
    opcoesDeAcessibilidade.classList.toggle('apresenta-lista')

    const botaoSelecionad = botaoDeAcessibilidade.getAttribute('aria-expanded') === 'true';
    })
    let tamanhoAtualFonte = 1;

    aumentaFonteBotao.addEventListener('click', function () {
        tamanhoAtualFonte += 0.1;
        document.body.style.fontSize = `${tamanhoAtualFonte}rem`

    })

    diminuiFonteBotao.addEventListener('click', function () {
        tamanhoAtualFonte -= 0.1;
        document.body.style.fontSize = `${tamanhoAtualFonte}rem`

    })
})