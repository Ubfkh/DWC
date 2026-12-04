import { Component } from '@angular/core';

@Component({
  selector: 'app-enfrentamiento-epico',
  standalone: true,
  templateUrl: './EnfrentamientoEpico.html',
  styleUrl: './EnfrentamientoEpico.css',
})

export class EnfrentamientoEpico {
  dragones = 0;
  robots = 0;
  ganador = '';
  terminado = false;

  sumDragon(): void {
    if (!this.terminado) {
      this.dragones++;
      this.actualizar();
    }
  }

  sumRobot(): void {
    if (!this.terminado) {
      this.robots++;
      this.actualizar();
    }
  }

  reiniciar(): void {
    this.dragones = 0;
    this.robots = 0;
    this.ganador = '';
    this.terminado = false;
  }

  actualizar(): void {
    if (this.dragones > this.robots) {
      this.ganador = 'Los dragones van ganando';
    } else if (this.dragones < this.robots) {
      this.ganador = 'Los robots van ganando';
    } else {
      this.ganador = 'Van empate';
    }
  }

  resultados(): void {
    if (this.dragones > this.robots) {
      this.ganador = 'Los dragones han ganado \n🐉🐉🐉🐉🏆🐉🐉🐉🐉';
    } else if (this.dragones < this.robots) {
      this.ganador = 'Los robots han ganado \n🤖🤖🤖🤖🏆🤖🤖🤖🤖';
    } else {
      this.ganador = 'Han empatado \n🐉🐉🐉🐉🏆🤖🤖🤖🤖';
    }

    this.terminado = true;
  }
}
