class Juego {
  constructor() {

    // CLASE BOTÓN ACELERAR
    this.botonAcelerar = class {
      constructor() {
        this.radio = 40;
        this.tiempoVida = 60;
        this.contador = 0;
        this.reaparecer();
      }

      reaparecer() {
        this.x = random(80, width - 80);
        this.y = random(100, height - 80);
        this.contador = 0;
      }

      actualizar() {
        this.contador++;
        if (this.contador >= this.tiempoVida) {
          this.reaparecer();
        }
      }

      dibujar() {
        fill(255);
        circle(this.x, this.y, this.radio * 2);
      }

      fuePresionado(mx, my) {
        return dist(mx, my, this.x, this.y) < this.radio;
      }
    };

    // CLASE BOTÓN OBSTÁCULO
    this.botonObstaculo = class {
      constructor() {
        this.radio = 40;
        this.tiempoVida = 70;
        this.contador = 0;
        this.reaparecer();
      }

      reaparecer() {
        this.x = random(80, width - 80);
        this.y = random(100, height - 80);
        this.contador = 0;
      }

      actualizar() {
        this.contador++;
        if (this.contador >= this.tiempoVida) {
          this.reaparecer();
        }
      }

      dibujar() {
        stroke(255);
        fill(255, 200, 200);
        circle(this.x, this.y, this.radio * 2);
      }

      fuePresionado(mx, my) {
        return dist(mx, my, this.x, this.y) < this.radio;
      }
    };

    // CLASE PERSONAJE
    this.Personaje = class {
      constructor() {
        this.posX = 100;
        this.posY = 0;
        this.estado = "normal";
        this.tamano = 400;
        this.velocidadAnimacion = 12;
      }

      dibujar() {
        if (frameCount % this.velocidadAnimacion === 0) {
          framePersonaje = (framePersonaje + 1) % cantidadframes;
        }

        if (this.estado === "acelerando") {
          image(imgAcelera[framePersonaje], this.posX, this.posY, this.tamano, this.tamano);
        } else if (this.estado === "frenando") {
          image(imgFrena, this.posX, this.posY, this.tamano, this.tamano);
        } else {
          image(imgNormal[framePersonaje], this.posX, this.posY, this.tamano, this.tamano);
        }
      }

      estadoNormal() {
        this.estado = "normal";
        this.velocidadAnimacion = 12;
      }

      acelerar() {
        this.estado = "acelerando";
        this.velocidadAnimacion = 4;
      }

      desacelerar() {
        this.estado = "frenando";
      }

      avanzarFinal() {
        this.posX += 7;
      }

      reiniciarPosicion() {
        this.posX = 100;
        this.posY = 0;
      }
    };

    // CLASE TEMPORIZADOR
    this.Temporizador = class {
      constructor(segundosIniciales) {
        this.tiempoInicial = segundosIniciales;
        this.tiempoRestante = segundosIniciales;
      }

      actualizar() {
        if (frameCount % 60 === 0 && this.tiempoRestante > 0) {
          this.tiempoRestante--;
        }
      }

      dibujar() {
        noStroke();
        fill(0, 0, 0, 160);
        rect(20, 20, 165, 45, 10);

        fill(this.tiempoRestante <= 5 ? color(255, 80, 80) : color(255));

        textAlign(LEFT, CENTER);
        textSize(20);
        text("Tiempo: " + this.tiempoRestante + "s", 32, 42);
      }

      seAcabo() {
        return this.tiempoRestante <= 0;
      }

      reiniciar() {
        this.tiempoRestante = this.tiempoInicial;
      }
    };

    this.miPersonaje = new this.Personaje();
    this.btnAcelerar = new this.botonAcelerar();
    this.btnFrenar = new this.botonObstaculo();
    this.miTemporizador = new this.Temporizador(25);
    
    this.tiempoEfecto = 0;
    this.efectoActual = "normal";

    this.distanciaRecorrida = 0;
    this.distanciaMeta = 6000;

    this.cruzandoMeta = false;
    this.metaX = width;

    this.estadoJuego = "inicio";
  }

  actualizarYDibujar() {
    if (this.estadoJuego === "inicio") {
      this.pantallaInicio();
    } else if (this.estadoJuego === "jugando") {
      this.pantallaJuego();
    } else if (this.estadoJuego === "creditos") {
      this.pantallaCreditos();
    } else if (this.estadoJuego === "perdiste") {
      this.pantallaPerdiste();
    } else if (this.estadoJuego === "ganaste") {
      this.pantallaGanaste();
    }
  }

  reiniciarJuego() {
    this.detenerTodosLosSonidos();
    this.miTemporizador.reiniciar();
    this.distanciaRecorrida = 0;
    this.tiempoEfecto = 0;
    this.efectoActual = "normal";
    this.fondoX = 0;
    this.velocidadFondo = 2;
    this.cruzandoMeta = false;
    this.metaX = width;

    this.miPersonaje.reiniciarPosicion();
    this.btnAcelerar.reaparecer();
    this.btnFrenar.reaparecer();
  }

  actualizarSonidos(estado) {
    if (estado === "acelerando") {
      if (!sndBici.isPlaying()) sndBici.loop();
      if (!sndAcelerar.isPlaying()) sndAcelerar.loop();
    } else if (estado === "frenando") {
      if (sndBici.isPlaying()) sndBici.stop();
      if (sndAcelerar.isPlaying()) sndAcelerar.stop();
    } else {
      if (sndAcelerar.isPlaying()) sndAcelerar.stop();
      if (!sndBici.isPlaying()) sndBici.loop();
    }
  }

  detenerTodosLosSonidos() {
    if (sndBici.isPlaying()) sndBici.stop();
    if (sndAcelerar.isPlaying()) sndAcelerar.stop();
    if (sndFrenar.isPlaying()) sndFrenar.stop();
  }

  pantallaInicio() {
    noStroke();
    image(imgFondo, 0, 0, width, height);

    fill(0, 0, 0, 170);
    rect(0, 0, width, height);

    fill(255);
    textAlign(CENTER, CENTER);
    textSize(42);
    text("¡VOY TARDE!", width / 2, 65);

    push();
    stroke(255);
    rectMode(CENTER);
    fill(0, 0, 0, 210);
    rect(width / 2, 165, 660, 95, 15);
    rectMode(CORNER);
    pop();
 
    textSize(18);
    fill(220);
    text("Llega a la meta antes de que se acabe el tiempo.", width / 2, 138);
    text("Haz clic en los círculos que aparecen en pantalla para ACELERAR", width / 2, 165); 
    text("pero ten cuidado, algunos te harán FRENAR.", width / 2, 192);

    // Botones subidos y compactados para entrar en altura 400
    this.dibujarBoton("JUGAR", width / 2, 260, 220, 48);
    this.dibujarBoton("CRÉDITOS", width / 2, 325, 220, 48);
  }

  pantallaJuego() {
    image(imgFondo, this.fondoX, 0, width, height);
    image(imgFondo, this.fondoX + width, 0, width, height);

    if (!this.cruzandoMeta) {
      this.fondoX -= this.velocidadFondo;
      if (this.fondoX <= -width) {
        this.fondoX = 0;
      }

      if (this.tiempoEfecto > 0) {
        this.tiempoEfecto--;
        if (this.efectoActual === "acelerando") {
          this.miPersonaje.acelerar();
          this.velocidadFondo = 6;
          this.actualizarSonidos("acelerando");
        } else if (this.efectoActual === "frenando") {
          this.miPersonaje.desacelerar();
          this.velocidadFondo = 0;
          this.actualizarSonidos("frenando");
        }
      } else {
        this.efectoActual = "normal";
        this.miPersonaje.estadoNormal();
        this.velocidadFondo = 2;
        this.actualizarSonidos("normal");
      }

      this.distanciaRecorrida += this.velocidadFondo;

      if (this.distanciaRecorrida >= this.distanciaMeta) {
        this.distanciaRecorrida = this.distanciaMeta;
        this.cruzandoMeta = true;
      }

      this.miPersonaje.dibujar();

      if (!(this.tiempoEfecto > 0 && this.efectoActual === "frenando")) {
        this.btnAcelerar.actualizar();
        this.btnAcelerar.dibujar();

        this.btnFrenar.actualizar();
        this.btnFrenar.dibujar();
      }

      this.miTemporizador.actualizar();
      if (this.miTemporizador.seAcabo() && !this.cruzandoMeta) {
        this.detenerTodosLosSonidos();
        this.estadoJuego = "perdiste";
      }
    } else {
      this.actualizarSonidos("acelerando");

      if (this.metaX > 480) {
        this.metaX -= 6;
        this.fondoX -= 6;
        if (this.fondoX <= -width) {
          this.fondoX = 0;
        }
      }

      // Meta ajustada al alto de 400 (y=40, alto=340)
      image(imgMeta, this.metaX, 40, 220, 340);

      this.miPersonaje.acelerar();
      this.miPersonaje.avanzarFinal();
      this.miPersonaje.dibujar();

      if (this.miPersonaje.posX > width) {
        this.detenerTodosLosSonidos();
        this.estadoJuego = "ganaste";
      }
    }

    this.miTemporizador.dibujar();
    this.dibujarBarraMeta();

    noStroke();
    this.dibujarBoton("MENÚ", 720, 42, 120, 42);
  }

  dibujarBarraMeta() {
    let barraX = 210;
    let barraY = 30;
    let barraAncho = 380;
    let barraAlto = 24;

    fill(0, 0, 0, 160);
    stroke(255);
    strokeWeight(2);
    rect(barraX, barraY, barraAncho, barraAlto, 12);

    let progreso = map(this.distanciaRecorrida, 0, this.distanciaMeta, 0, barraAncho);
    noStroke();
    fill(40, 210, 90);
    rect(barraX, barraY, progreso, barraAlto, 12);

    fill(255);
    textAlign(CENTER, CENTER);
    textSize(14);
    text("META: " + floor(this.distanciaRecorrida) + " / " + this.distanciaMeta + " m", barraX + barraAncho / 2, barraY + barraAlto / 2);
  }

  pantallaCreditos() {
    noStroke();
    background(30, 30, 45);

    fill(255);
    textAlign(CENTER, CENTER);

    textSize(38);
    text("CRÉDITOS", width / 2, 85);

    textSize(24);
    text("Realizado por: Rodrigo Parra y Mia Panizza", width / 2, 175);
    text("Comisión 3", width / 2, 225);

    this.dibujarBoton("VOLVER", width / 2, 315, 220, 50);
  }

  pantallaPerdiste() {
    noStroke();
    background(140, 25, 25);

    fill(255);
    textAlign(CENTER, CENTER);

    textSize(44);
    text("Llegué tarde...", width / 2, 95);

    textSize(22);
    text("Recorriste " + floor(this.distanciaRecorrida) + " de " + this.distanciaMeta + " metros.", width / 2, 160);

    this.dibujarBoton("REINTENTAR", width / 2, 245, 240, 50);
    this.dibujarBoton("MENÚ", width / 2, 315, 240, 50);
  }

  pantallaGanaste() {
    noStroke();
    background(30, 130, 60);

    fill(255);
    textAlign(CENTER, CENTER);

    textSize(44);
    text("¡LLEGASTE A LA PRÁCTICA!", width / 2, 95);

    textSize(22);
    text("Completaste el recorrido con " + this.miTemporizador.tiempoRestante + "s de sobra.", width / 2, 160);

    this.dibujarBoton("JUGAR DE NUEVO", width / 2, 245, 250, 50);
    this.dibujarBoton("MENÚ", width / 2, 315, 250, 50);
  }

  dibujarBoton(texto, x, y, ancho, alto) {
    noStroke();
    rectMode(CENTER);
    if (this.clicEnBoton(mouseX, mouseY, x, y, ancho, alto)) {
      fill(255, 180, 0);
    } else {
      fill(255);
    }

    rect(x, y, ancho, alto, 12);

    fill(20);
    textAlign(CENTER, CENTER);
    textSize(18);
    text(texto, x, y);
    rectMode(CORNER);
  }

  
  clicEnBoton(mx, my, x, y, ancho, alto) {
    return (
      mx > x - ancho / 2 &&
      mx < x + ancho / 2 &&
      my > y - alto / 2 &&
      my < y + alto / 2
    );
  }

  manejarClic(mx, my) {
    if (this.estadoJuego === "inicio") {
      if (this.clicEnBoton(mx, my, width / 2, 260, 220, 48)) {
        this.reiniciarJuego();
        this.estadoJuego = "jugando";
      } else if (this.clicEnBoton(mx, my, width / 2, 325, 220, 48)) {
        this.estadoJuego = "creditos";
      }
    } else if (this.estadoJuego === "creditos") {
      if (this.clicEnBoton(mx, my, width / 2, 315, 220, 50)) {
        this.estadoJuego = "inicio";
      }
    } else if (this.estadoJuego === "perdiste") {
      if (this.clicEnBoton(mx, my, width / 2, 245, 240, 50)) {
        this.reiniciarJuego();
        this.estadoJuego = "jugando";
      } else if (this.clicEnBoton(mx, my, width / 2, 315, 240, 50)) {
        this.estadoJuego = "inicio";
      }
    } else if (this.estadoJuego === "ganaste") {
      if (this.clicEnBoton(mx, my, width / 2, 245, 250, 50)) {
        this.reiniciarJuego();
        this.estadoJuego = "jugando";
      } else if (this.clicEnBoton(mx, my, width / 2, 315, 250, 50)) {
        this.estadoJuego = "inicio";
      }
    } else if (this.estadoJuego === "jugando") {
      // Botón MENÚ arriba a la derecha
      if (this.clicEnBoton(mx, my, 720, 42, 120, 42)) {
        this.detenerTodosLosSonidos();
        this.estadoJuego = "inicio";
        return;
      }

      // Clics en los círculos de acelerar y frenar
      if (!(this.tiempoEfecto > 0 && this.efectoActual === "frenando")) {
        if (this.btnAcelerar.fuePresionado(mx, my)) {
          this.efectoActual = "acelerando";
          this.tiempoEfecto = 60;
          this.btnAcelerar.reaparecer();
        } else if (this.btnFrenar.fuePresionado(mx, my)) {
          this.efectoActual = "frenando";
          this.tiempoEfecto = 60;
          if (!sndFrenar.isPlaying()) sndFrenar.play();
          this.btnFrenar.reaparecer();
        }
      }
    }
  }
}
