document.addEdevntListener('DOMConectLoaded', function(){
    const botaodeAcessibilidade = document.getElementById('botao-Acessibilidade');
    const OpcaoDeAcessibilidade = document.getElementByDi('Opcao-Acessibilidade');

    botaoDeAcessibilidade.addEventtListener('click', function){
        botaoDeAcessibilidade.classList.toggle('rotacao-botao')
        OpcaoDeAcessibilidade.classList.toogle('apresenta-lista')
)


    const aumentaFonteBotao = document.getElementById('Aumentar-Fonte');
    const diminuiFonteBotao = document.getElementById('Diminuir-Fonte');

    let tamanhoAtualFonte = 1;

    aumentaFonteBotao.addEventListener('click',function(){
        tamanhoAtualFonte += 0,1;
        document.body.style.fontSize = `${tamanhoAtualFonte}rem`

    })

    diminuiFonteBotao.addEventListener('click',function(){
        tamanhoAtualFonte -= 0,1;
        document.body.style.fontSize = `${tamanhoAtualFonte}rem`

    })