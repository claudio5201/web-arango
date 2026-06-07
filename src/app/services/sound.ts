import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class Sound {
  play(file: string, volume: number = 0.4): void {
    const audio = new Audio(`/audio/${file}`);
    audio.volume = volume;
    audio.currentTime = 0;

    audio.play().catch(error => {
      console.error('No se pudo reproducir el sonido:', file, error);
    });
  }
}