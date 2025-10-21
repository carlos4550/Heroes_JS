
const baseDeDatos = [{
    id: 'hero1',
    nombre: "Hombre Nuclear",
    edad: 29,
    identidadSecreta: "Pepito Gómez",
    foto: "imgs/nuclear.png",
    poderes: [
        "Resistencia a la radiación",
        "Hacerse pequeño",
        "Emitir rayos de radiación"
    ]
    },
    {
        id: 'hero2',
        nombre: "Mujer Musculosa",
        edad: 39,
        identidadSecreta: "Juanita Grandes",
        foto: "imgs/musculosa.jpg",
        poderes: [
            "Puñetazo de un millón de toneladas",
            "Resistencia al daño",
            "Reflejos sobrehumanos"
        ]
    },
    {
        id: 'hero3',
        nombre: "Super Cosmos",
        edad: 1000000,
        identidadSecreta: "Desconocida",
        foto: "imgs/cosmos.jpg",
        poderes: [
            "Inmortalidad",
            "Inmunidad al calor",
            "Teletransportación",
            "Viaje interdimensional"
        ]
    }
];

// No es necesario crearlo de forma global
const DOMHeroes = document.getElementById('heroes');

function renderizarHeroes() {
    //const DOMHeroes = document.querySelector('section');
    
    /*
    for (const hero of baseDeDatos){
        // chicha!!!
    }*/

    baseDeDatos.forEach( hero => {
        // Article
        const myArticle = document.createElement('article');

        // Nombre
        const myH2 = document.createElement('h2');
        myH2.textContent = hero.nombre;
        myArticle.appendChild(myH2);

        // --------------------------------------
        // Div1 para la imagen
        const myDiv1 = document.createElement('div');
        myDiv1.classList.add("imagen");
        //myDiv1.addEventListener('mouseout',ocultarInfo.bind(this,hero));

        const myParaImg = document.createElement('p');
        const image = document.createElement('img');
        image.setAttribute('src',hero.foto);
        myParaImg.appendChild(image);

        const myParaInfo = document.createElement('p');
        myParaInfo.textContent = 'Más info';
        myDiv1.classList.add("info");
        //myParaInfo.addEventListener('mouseover',mostrarInfo.bind(this,hero));

        myDiv1.appendChild(myParaImg);
        myDiv1.appendChild(myParaInfo);
        myArticle.appendChild(myDiv1);

        // --------------------------------------
        // Div2 para la ficha del super heroe
        const myDiv2 = document.createElement('div');
        myDiv2.setAttribute("id",hero.id);
        //myDiv2.style.display="none";
        myDiv2.classList.add("oculto");

        const myPara1 = document.createElement('p');
        const myPara2 = document.createElement('p');
        const myPara3 = document.createElement('p');
        const myPara4 = document.createElement('p');
        const myPara5 = document.createElement('p');

        myPara1.textContent = "Identidad Secreta";
        myPara1.style.fontWeight = 'bold';

        myPara2.textContent = hero.identidadSecreta;
        
        myPara3.style.fontWeight = 'bold';
        myPara3.textContent = "Edad";

        myPara4.textContent = hero.edad;

        myPara5.style.fontWeight = 'bold';
        myPara5.textContent = 'Superpoderes:';

        const myList = document.createElement('ul');
        const superPowers = hero.poderes;
        for (const power of superPowers) {
            const listItem = document.createElement('li');
            listItem.textContent = power;
            myList.appendChild(listItem);
        }

        myDiv2.appendChild(myPara1);
        myDiv2.appendChild(myPara2);
        myDiv2.appendChild(myPara3);
        myDiv2.appendChild(myPara4);
        myDiv2.appendChild(myPara5);
        myDiv2.appendChild(myList);
        myArticle.appendChild(myDiv2);
        // --------------------------------------

        // ------------------------------------
        // SEGUNDA FORMA....        
        //Evento mouse del mas info
        // myParaInfo.addEventListener('mouseover',e=>{
        //     myDiv2.style.display="block";
        // });

        // /*myParaInfo.addEventListener('mouseout',e=>{
        //      myDiv2.style.display="none";
        // });*/

        // myDiv1.addEventListener('mouseout',e=>{
        //     myDiv2.style.display="none";
        // });

        myParaInfo.addEventListener('click',e=>{
             myDiv2.classList.toggle('oculto');
        });

        //------------------------------------

        DOMHeroes.appendChild(myArticle);

    });

}

// --------------------
// EVENTOS

function mostrarInfo(obj, evento){
    const ficha = document.querySelector("#"+obj.id);
    ficha.style.display = 'block';
    //ficha.classList.toggle('oculto');
}

function ocultarInfo(obj, evento){
    const ficha = document.querySelector("#"+obj.id);
    ficha.style.display = 'none';
    //ficha.classList.toggle('oculto');
}

renderizarHeroes();

// --------------------------
// FORMULARIO
/*document.formFichero.comentarios.addEventListener('input',e =>{
    
    if (!document.formFichero.comentarios.checkValidity()) {
        if (e.target.validity.tooShort)
            e.target.setCustomValidity("No seas tímido!!! escribe tu comentario");
        else
            e.target.setCustomValidity("");
    }
    else{
        e.target.setCustomValidity("");
    }

});*/

// OTRA FORMA....
const comentarios = document.getElementById('comentarios');
comentarios.addEventListener('input', e =>{  
    if(comentarios.validity.tooShort){
      comentarios.setCustomValidity('No seas tímido!!! escribe tu comentario');
    }else{
      comentarios.setCustomValidity('');
    }
  });
