document.addEdevntListener('DOMConectLoaded', function(){
    const botaodeAcessibilidade = document.getElementById('botao-Acessibilidade');
    const OpcaoDeAcessibilidade = document.getElementByDi('Opcao-Acessibilidade');

    botaoDeAcessibilidade.addEventtListener('click', function(){
        botaoDeAcessibilidade.classList.toggle('rotacao-botao')
        OpcaoDeAcessibilidade.classList.toogle('apresenta-lista')

        const botaoSelecionado = botaoDeAcessibilidade.getAttribute('aria-') === 'true';
        botaoDeAcessibilidade.setAttribute('aria-expanded',!botaoSelecionado)
    })

    const aumentaFonteBotao = document.getElementById('Aumentar-Fonte');
    const diminuiFonteBotao = document.getElementById('Diminuir-Fonte');

    const alternaContraste = document.getElementById('Alerna-Contraste');

    let tamanhoAtualFonte = 1;

    aumentaFonteBotao.addEventListener('click',function(){
        tamanhoAtualFonte += 0,1;
        document.body.style.fontSize = `${tamanhoAtualFonte}rem`
    })

    diminuiFonteBotao.addEventListener('click',function(){
        tamanhoAtualFonte -= 0,1;
        document.body.style.fontSize = `${tamanhoAtualFonte}rem`
    })

    alternaContraste.addEventListener('click', function(){
        document.body.classList.toggle('alto-contraste')
    })
})

ScrollReveal().reveal('#inicio',{delay: 500});
ScrollReveal().reveal('#tropicalia',{delay: 500});
ScrollReveal().reveal('#galeria',{delay: 500});
ScrollReveal().reveal('#contato',{delay: 500});