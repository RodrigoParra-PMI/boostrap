//Integrantes: Rodrigo Parra legajo: 122830/0 y Mia Panizza legajo:127008/7
//Comision 3
//link video Rodrigo:https://youtu.be/LwgJLacZUsQ?si=s_Rpxru9FpRG6kNi
//link video Mia: https://youtu.be/G12MtaxFQC0?si=CZQIIb9P0_oOj01d
let imgNormal = [];
let imgAcelera = [];
let imgFrena;
let imgFondo;
let imgMeta;

let sndBici;
let sndAcelerar;
let sndFrenar;

let framePersonaje = 0;
let cantidadframes = 2;

let miJuego;

function preload() {
  imgFondo = loadImage("data/fondo.png");
  imgMeta = loadImage("data/meta.png");

  for (let i = 0; i < cantidadframes; i++) {
    imgNormal[i] = loadImage("data/bicicleta" + (i + 1) + ".png");
  }
  for (let i = 0; i < cantidadframes; i++) {
    imgAcelera[i] = loadImage("data/bicicletaAcelera" + (i + 1) + ".png");
  }
  imgFrena = loadImage("data/bicicletaFrena.png");
  sndBici = loadSound("data/bici.mp3");
  sndAcelerar = loadSound("data/acelerar.mp3");
  sndFrenar = loadSound("data/Frenar.mp3");
}

function setup() {
  createCanvas(800, 400);
  
  sndFrenar.setVolume(0.3);
  
  miJuego = new Juego();
}

function draw() {  
  miJuego.actualizarYDibujar();
}

function mousePressed() {
  miJuego.manejarClic(mouseX, mouseY);
}
