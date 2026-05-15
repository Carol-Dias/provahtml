// Variável que controla a transformação da página
let sc_caroline_transformada = false;

// Função responsável por transformar a página
function sc_caroline_transformar(){

    // Seleciona os textos principais
    const titulo = document.querySelector(".sc_caroline_titulo");
    const subtitulo = document.querySelector(".sc_caroline_subtitulo");

    // Seleciona os títulos e textos dos cards
    const cardsTitulo = document.querySelectorAll(".sc_caroline_card h2");
    const cardsTexto = document.querySelectorAll(".sc_caroline_card p");

    // Seleciona imagem principal
    const banner = document.querySelector(".sc_caroline_banner_img");

    // Seleciona imagens dos cards
    const img1 = document.getElementById("sc_caroline_img_card1");
    const img2 = document.getElementById("sc_caroline_img_card2");
    const img3 = document.getElementById("sc_caroline_img_card3");
    const img4 = document.getElementById("sc_caroline_img_card4");

    // Seleciona o body
    const body = document.body;

    // Verifica se a página está na versão normal
    if(sc_caroline_transformada === false){

        // MUDA O TOPO
        titulo.innerHTML = "Selina Kyle 🐈‍⬛";
        subtitulo.innerHTML = "Gotham City";

        // MUDA A IMAGEM PRINCIPAL
        banner.src =
        "https://thumbs.dreamstime.com/b/bela-colagem-de-gatos-do-gato-imagem-criativa-conceitual-linda-mulher-retrata-vv-198799394.jpg";

        // MUDA OS TÍTULOS DOS CARDS
        cardsTitulo[0].innerHTML = "Roubo & Estratégia 🖤";
        cardsTitulo[1].innerHTML = "Noites em Gotham 🌙";
        cardsTitulo[2].innerHTML = "Instinto Felino ✨";
        cardsTitulo[3].innerHTML = "Companheiros Felinos 🐾";

        // MUDA OS TEXTOS DOS CARDS
        cardsTexto[0].innerHTML =
        "Cada missão exige inteligência, precisão e elegância.";

        cardsTexto[1].innerHTML =
        "A cidade ganha vida quando o caos encontra a liberdade.";

        cardsTexto[2].innerHTML =
        "Aprendi a confiar na intuição, nos reflexos e no mistério.";

        cardsTexto[3].innerHTML =
        "Os gatos sempre entenderam o que existe nas sombras.";

        // MUDA AS IMAGENS DOS CARDS
        img1.src =
        "https://i.pinimg.com/736x/63/1f/f0/631ff03f7905e5f5a4d4db03c5e4d7c4.jpg";

        img2.src =
        "https://i.pinimg.com/1200x/a2/32/be/a232bea244e22772504b8d6435276d9b.jpg";

        img3.src =
        "https://i.pinimg.com/736x/25/33/6a/25336a1555bf83011ae1d5365b01e583.jpg";

        img4.src =
        "https://i.pinimg.com/736x/a1/eb/fb/a1ebfbed3420d79cb997f970d5a20791.jpg";

        // MUDA O TEMA DA PÁGINA
        body.classList.add("sc_caroline_mulher_gato");

        // Atualiza o estado da transformação
        sc_caroline_transformada = true;

    }else{

        // VOLTA PARA O ESTADO NORMAL
        titulo.innerHTML = "Caroline Dias";
        subtitulo.innerHTML = "Meu Universo";

        // VOLTA IMAGEM PRINCIPAL
        banner.src =
        "https://i.pinimg.com/1200x/1e/38/b4/1e38b41d53a59b906c7404e5e9712c2b.jpg";

        // VOLTA TÍTULOS ORIGINAIS
        cardsTitulo[0].innerHTML = "Livros 💖🍫🍷";
        cardsTitulo[1].innerHTML = "Viver 🌈🌊🏖️";
        cardsTitulo[2].innerHTML = "Conexão 🌌🌠🌍🪐";
        cardsTitulo[3].innerHTML = "Gatos 🐈🧶🎾";

        // VOLTA TEXTOS ORIGINAIS
        cardsTexto[0].innerHTML =
        "Amo colecionar vidas que nunca vivi, sentir saudades de lugares onde nunca estive e me apaixonar por pessoas que só existem porque um livro decidiu me apresentar a elas.";

        cardsTexto[1].innerHTML =
        "Amo a sensação de estar viva, de colecionar momentos verdadeiros, conexões sinceras e sentir o privilégio de amar intensamente cada pedaço da vida com pessoas que valem a pena.";

        cardsTexto[2].innerHTML =
        "Adoro me sentir conectada comigo mesma, aos meus ideais e ao caminho que o universo desenha para mim.";

        cardsTexto[3].innerHTML =
        "Gosto de gatos porque, de alguma forma, eles me fazem sentir mais conectada comigo mesma.";

        // VOLTA AS IMAGENS ORIGINAIS
        img1.src =
        "https://i.pinimg.com/736x/a7/4f/a5/a74fa5ca45d91a01c2afd5b2ee008403.jpg";

        img2.src =
        "https://i.pinimg.com/736x/4e/71/69/4e7169c8fc866bc62e2e4cc757e945be.jpg";

        img3.src =
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQjNfSGLxvy762p63ZrWy64H-sbsLx_gbKYJw&s";

        img4.src =
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQZzud_MnHL7DRteLJUQbpfDvJaF0af9kwm3g&s";

        // REMOVE O TEMA DA MULHER-GATO
        body.classList.remove("sc_caroline_mulher_gato");

        // Atualiza o estado
        sc_caroline_transformada = false;
    }

}