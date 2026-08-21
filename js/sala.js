const salas = {

    1:{

        nome:"Sala Premium",

        cidade:"📍 Curitiba - PR",

        capacidade:"👥 Até 8 pessoas",

        avaliacao:"⭐ 4.9 (132 avaliações)",

        preco:35,

        descricao:"Sala moderna para reuniões, treinamentos e trabalho colaborativo.",

        imagem:"../img/rooms/sala1.jpg"

    },

    2:{

        nome:"Coworking Moderno",

        cidade:"📍 São Paulo - SP",

        capacidade:"👥 Até 15 pessoas",

        avaliacao:"⭐ 4.8 (98 avaliações)",

        preco:50,

        descricao:"Ambiente compartilhado ideal para freelancers, startups e equipes.",

        imagem:"../img/rooms/sala2.jpg"

    },

    3:{

        nome:"Sala Executiva",

        cidade:"📍 Rio de Janeiro - RJ",

        capacidade:"👥 Até 5 pessoas",

        avaliacao:"⭐ 5.0 (215 avaliações)",

        preco:70,

        descricao:"Sala privativa equipada para reuniões executivas e videoconferências.",

        imagem:"../img/rooms/sala3.jpg"

    }

};

const params = new URLSearchParams(window.location.search);

const id = params.get("id") || 1;

const sala = salas[id];

document.getElementById("roomName").textContent = sala.nome;
document.getElementById("roomRating").textContent = sala.avaliacao;
document.getElementById("roomLocation").textContent = sala.cidade;
document.getElementById("roomCapacity").textContent = sala.capacidade;
document.getElementById("roomDescription").textContent = sala.descricao;
document.getElementById("roomPrice").textContent = `R$ ${sala.preco}/hora`;
document.getElementById("mainImage").src = sala.imagem;

const mainImage = document.getElementById("mainImage");

const thumbnails = document.querySelectorAll(".thumbnail");

thumbnails.forEach(image => {

    image.addEventListener("click", () => {

        mainImage.src = image.src;

        thumbnails.forEach(img => {

            img.classList.remove("active");

        });

        image.classList.add("active");

    });

});
const horas = document.getElementById("horas");

const valor = document.getElementById("valorTotal");

const precoHora = sala.preco;

horas.addEventListener("change", () => {    

    let total = horas.value * precoHora;

    valor.textContent = `R$ ${total}`;

});

document.getElementById("reservar").addEventListener("click", () => {

    alert("Reserva realizada com sucesso!");

});