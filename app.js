

//Texto, puntos y botones
const text = document.getElementById("text");
const point = document.getElementById("0");
const clicks = document.getElementById("1");




//cajas

const puntosBox = document.getElementById("puntosBox");
const tienda = document.getElementById("tiendaCompleta");

//valores extra

let extra = 0;
let jackpotExtra = 0;

//Botones Puntos

const btn = document.getElementById("boton");
const pBtn = document.getElementById("punto");
const pGBtn = document.getElementById("puntoGrande");
const pJBtn = document.getElementById("puntoJackpot");
const tiendaBtn = document.getElementById("tiendaBtn");

//Datos


class puntoData {
	constructor(tipo){
	this.tipo = tipo;
	this.cantidad = 0;	
	}
    static mostrarLista(lista){
		console.log("----RESUMEN DE PUNTOS----");
		console.table(lista);
	}
}

let datos = [
new puntoData("Jackpot"),
new puntoData("Normal"),
new puntoData("Grande")
];


//SUERTE TIENDA Y MÁS

// Traductor de puntos y precios

const formateador = new Intl.NumberFormat("en-US", {
	notation: "compact",
	maximumFractionDigits: 1
});



//VALORES

let nivelMulti = 0;
let multi = 1;
let multiPrecio = 100;
let multiX = 1.5;



let nivelLucky = 0;
let lucky = 1;
let luckyPrecio = 500;
let luckyX = 1.5;


//Estadistica puntos
let puntosActuales = 0;
let clicksActuales = 0;

//MULTI
let multiYes = true;

const multiText1 = document.getElementById("multi1"); 
const multiText2 = document.getElementById("multi2");
const multiText3 = document.getElementById("multi3");
const multiText4 = document.getElementById("multi4");
const multiTextPrice = document.getElementById("multiPrice");

//LUCK
let luckyYes = true;

const luckyText1 = document.getElementById("lucky1");
const luckyText2 = document.getElementById("lucky2");
const luckyText3 = document.getElementById("lucky3");
const luckyText4 = document.getElementById("lucky4");
const luckyTextPrice = document.getElementById("luckyPrice");


//Botones

const multiBtn = document.getElementById("multiButton");

const luckyBtn = document.getElementById("luckyButton");



//funciones: color

function hex() {
	
	const random = Math.floor(Math.random() * 16777215).toString(16);
	return "#"+ random.padStart(6, "0");
}

//funciones: Visibilidad
function toggle(a){
	a.classList.toggle("h");
}


function toggleVisibility(e, a){
	if(e === true) {
	    a.classList.remove("invisible");
	} else {
		a.classList.add("invisible");
	}
}
//funciones: movimiento
function all(e){
	
	e.style.left = `${Math.floor(Math.random() * (caja.clientWidth - 50))}px`;
	e.style.top = `${Math.floor(Math.random() * (caja.clientHeight - 50))}px`;
	e.style.backgroundColor = hex();
}

//Funciones de Valor y Texto

function render(e, v) {
	e.textContent = formateador.format(v);
}


function calculadora(tipo, elemento1, elemento2){
	
	if(tipo === "suma"){
	    return Math.floor(elemento1 + elemento2);
    }
    if(tipo === "resta"){
	    return Math.floor(elemento1 - elemento2);
    }
    if(tipo === "multiplicar"){
	    return Math.floor(elemento1 * elemento2);
    }
    if(tipo === "dividir"){
	    return Math.floor(elemento1 / elemento2);
    }
    if(tipo === "piso"){
	    return Math.floor(elemento1);
    }
}



//visibilidad por defecto

toggle(btn);

//eventos
btn.addEventListener("click", () => {
    
    toggle(puntosBox);
    toggle(btn);
    toggle(pBtn);
    toggle(text);
    toggle(tiendaBtn);
    all(pBtn);
    
});


//tienda entrada

tiendaBtn.addEventListener("click", () => {
    
    toggle(puntosBox);
    toggle(tienda);
    
    
	toggleVisibility(multiYes, multiTextPrice);
	toggleVisibility(luckyYes, luckyTextPrice);
	
    
});

//Punto normal
pBtn.addEventListener("click", () => {
	
	
	puntosActuales += calculadora("multiplicar", 1, multi);
	
	clicksActuales++;
	jackpotExtra++;
	
	render(clicks, clicksActuales);
	render(point, puntosActuales);
	
    let probabilidadNormal = Math.floor(Math.random() * 10000);
    let probabilidad = probabilidadNormal + (extra * lucky);
    
    
    
    datos.find(d => d.tipo === "Normal").cantidad++;
    
    
    //Probabilidades
    
    if(probabilidad >= 7000 && probabilidad < 9950){
		
		toggle(pGBtn);
		toggle(pBtn);
		all(pGBtn);
		
		extra = 0;
		
	} else if(probabilidad >= 9950 || jackpotExtra >= 300){
		
		toggle(pJBtn);
		toggle(pBtn);
		all(pJBtn);
		
		jackpotExtra = 0;
	
	} else {
		
		all(pBtn);
		extra++;
		
	}
	
});



//Punto Grande
pGBtn.addEventListener("click", () => {
	
	puntosActuales += calculadora("multiplicar", 20, multi);
	
	clicksActuales++;
	jackpotExtra += 5;
	
	
	render(clicks, clicksActuales);
	render(point, puntosActuales);
	
	let probabilidadReducida = Math.floor(Math.random() * 2000);
	let probabilidad = probabilidadReducida - extra + (15 * lucky);
	
	datos.find(d => d.tipo === "Grande").cantidad++;
	
	if(probabilidad <= 1800){
		
		toggle(pBtn);
		toggle(pGBtn);
		all(pBtn);
		
		extra = 0;
		
	
    } else if(probabilidad > 1950 || jackpotExtra === 300){
		
		toggle(pJBtn);
		toggle(pGBtn);
		all(pJBtn);
		
		jackpotExtra = 0;
		extra = 0;
		
	} else {
		
		all(pGBtn);
		
		extra++;

	}
});



//Jackpot
pJBtn.addEventListener("click", () => {
	
	puntosActuales += calculadora("multiplicar", 100, multi);
	
	clicksActuales++;
	
	jackpotExtra = 0;
	
	render(clicks, clicksActuales);
	render(point, puntosActuales);
	
	
	let probabilidadReducida = Math.floor(Math.random() * 2000);
	let probabilidad = probabilidadReducida - extra + (5 * lucky);
	
	datos.find(d => d.tipo === "Jackpot").cantidad++;
	
	if(probabilidad >= 1400 && probabilidad < 1900){
		
		toggle(pGBtn);
		toggle(pJBtn);
		all(pGBtn);
	    
	    extra = 0;
	    
    } else if(probabilidad > 1950){
		
		all(pJBtn);
		extra += 25;
		
	} else {
		
		toggle(pBtn);
		toggle(pJBtn);
		all(pBtn);
		
		extra = 0;
		
	}
});




//Multiplicador

multiBtn.addEventListener("click", () => {
	
	
	if(puntosActuales >= multiPrecio && nivelMulti < 10){
		
		puntosActuales -= multiPrecio;
		
		puntosActuales = calculadora("piso", puntosActuales);
		
		render(point, puntosActuales);
		
		multiPrecio *= multiX;
		
		multiPrecio = calculadora("piso", multiPrecio);
		
		render(multiText3, multiPrecio);
		
		multiX += 0.05;
		
		multi += 1;
		
		render(multiText2, multi);
		
		nivelMulti++
		
		render(multiText1, nivelMulti);
	} else {
		alert("No te alcanza, suma más puntos");
	}
	
	if(nivelMulti === 10){
		multiText4.textContent = "Maximo";
		multiYes = false;
		toggleVisibility(multiYes, multiTextPrice);
		multiBtn.disabled = true;
		
	}
	
	
	
});







luckyBtn.addEventListener("click", () => {
	
	
	if(puntosActuales >= luckyPrecio && nivelLucky < 10){
		
		puntosActuales -= luckyPrecio;
		
		luckyPrecio = calculadora("piso", luckyPrecio);
		
		render(point, puntosActuales);
		
		luckyPrecio *= luckyX;
		
		luckyPrecio = calculadora("piso", luckyPrecio);
		
		render(luckyText3, luckyPrecio);
		
		luckyX += 0.05;
		
		lucky += 2;
		
		render(luckyText2, lucky);
		
		nivelLucky++
		
		render(luckyText1, nivelLucky);
	} else {
		alert("No te alcanza, suma más puntos");
	}
	
	if(nivelLucky === 10){
		luckyText4.textContent = "Maximo";
		luckyYes = false;
		toggleVisibility(luckyYes, luckyTextPrice);
		luckyBtn.disabled = true;
		
	} 
	
	
	
});




//Tienda y Otros

