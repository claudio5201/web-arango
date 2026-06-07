import { Component } from '@angular/core';
import { Sound } from './services/sound';

@Component({
  selector: 'app-root',
  imports: [],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  constructor(private sound: Sound) {}

  hover(): void {
    this.sound.play('hover.wav', 0.22);
  }

  clickMenu(): void {
    this.sound.play('click.wav', 0.65);
  }
}