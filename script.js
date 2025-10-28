const Icon = document.getElementById('icon');
const imagem = document.getElementById('imagem');

Icon.addEventListener('click', () => {
    const form= document.getElementById('header');
    if(Icon.classList.contains('fa-palette')) {
        Icon.classList.remove('fa-palette');
        Icon.classList.add('fa-paintbrush');
        imagem.src='imagens/patiEEu2.jpg';
        body.classList.add('pink');
        main.classList.add('pink');
        header.classList.add('pink');


        } else {
        Icon.classList.remove('fa-paintbrush');
        Icon.classList.add('fa-palette');
        imagem.src='imagens/patiEEu.jpg';
        body.classList.remove('pink');
        main.classList.remove('pink');
        header.classList.remove('pink');
        }
});

