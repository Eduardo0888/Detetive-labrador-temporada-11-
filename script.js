const btnYoutube = document.getElementById("btnYoutube");
const btnEpisodio = document.getElementById("btnEpisodio");
const btnCanal = document.getElementById("btnCanal");
const conteudo = document.getElementById("conteudo");

// Texto de boas-vindas
conteudo.innerHTML = `
    <h2>👋 Bem-vindo ao site do Detetive Labrador!</h2>
    <p>
        Aqui você pode explorar os episódios da Temporada 11, conhecer o canal
        educativo e divertido, e aprender junto com o Detetive Labrador
        importantes lições sobre segurança, trabalho em equipe, atenção e raciocínio lógico.
        Clique nos botões acima para começar a aventura!
    </p>
`;

// Botão YouTube
btnYoutube.addEventListener("click", () => {
    window.open("https://www.youtube.com/@Eduardo-games0", "_blank");
});

// Botão Episódio
btnEpisodio.addEventListener("click", () => {
    conteudo.innerHTML = `
    <h2>Temporada 11 – Episódios 1 a 7</h2>
    <ul>
        <li><strong>Episódio 1:</strong> O Detetive Labrador inicia a temporada investigando um mistério na Cidade das Águas, onde pequenos acidentes estão acontecendo. Ele ensina às crianças sobre a importância de observar sinais de perigo e agir com cautela, desenvolvendo raciocínio lógico e atenção aos detalhes.</li>
        <li><strong>Episódio 2:</strong> Uma confusão surge no parque da cidade. O Detetive Labrador demonstra como trabalhar em equipe para resolver problemas, mostrando que a colaboração e a comunicação são essenciais para encontrar soluções eficazes.</li>
        <li><strong>Episódio 3:</strong> Os moradores percebem que objetos estão desaparecendo misteriosamente. O episódio destaca a importância da organização e do cuidado com os pertences pessoais, enquanto o Labrador ensina observação minuciosa e paciência.</li>
        <li><strong>Episódio 4:</strong> Uma tempestade inesperada atinge a cidade, e o Detetive ensina como reagir em situações de emergência, mostrando regras de segurança, planejamento antecipado e prevenção de acidentes, tudo de forma educativa para as crianças.</li>
        <li><strong>Episódio 5:</strong> Surgem conflitos entre os amigos do bairro. O episódio enfatiza resolução de conflitos, empatia e diálogo, reforçando que ouvir os outros e entender diferentes perspectivas ajuda a manter a harmonia na comunidade.</li>
        <li><strong>Episódio 6:</strong> Um desafio misterioso envolve pistas espalhadas pelo centro da cidade. O Detetive Labrador ensina como analisar informações, pensar criticamente e tomar decisões com base em evidências, estimulando habilidades cognitivas importantes.</li>
        <li><strong>Episódio 7:</strong> No episódio final desta sequência, um grande mistério reúne todos os moradores. O Labrador demonstra a importância da cooperação, do planejamento estratégico e da persistência. Crianças aprendem que enfrentar desafios com calma e raciocínio é mais eficaz do que agir impulsivamente.</li>
    </ul>
    `;
});

// Botão Canal
btnCanal.addEventListener("click", () => {
    conteudo.innerHTML = `
    <strong>Canal Detetive Labrador</strong><br><br>
    O canal Detetive Labrador é um desenho educativo infantil,
    voltado para segurança, bons hábitos, raciocínio lógico e
    resolução de problemas. Cada episódio combina aventura,
    aprendizado e diversão, utilizando personagens animais
    para ensinar princípios importantes às crianças.
    `;
});