import { Component } from '@angular/core';
import { Sound } from '../../services/sound';

@Component({
  selector: 'app-menu-retro',
  imports: [],
  templateUrl: './menu-retro.html',
  styleUrl: './menu-retro.css'
})
export class MenuRetro {
  constructor(private sound: Sound) {}

  hover(): void {
    this.sound.play('hover.wav', 0.22);
  }

  clickMenu(): void {
    this.sound.play('click.wav', 0.65);
  }
}