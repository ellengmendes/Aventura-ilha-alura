const botoes = document.querySelectorAll('.estilo-botao');

botoes.forEach(button => {
    button.addEventListener('click', function(){
        const passoAtual = document.querySelector('.ativo');
        const proximoPasso = 'passo-' + this.getAttribute('data-proximo');
        
        passoAtual.classList.remove('ativo');
        document.getElementById(proximoPasso).classList.add('ativo');
        
        // Rola pro topo no celular
        window.scrollTo(0, 0);
    });
});