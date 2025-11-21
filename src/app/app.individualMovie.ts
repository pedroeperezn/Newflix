import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NumberValueAccessor } from '@angular/forms';

   
@Component({
    selector: 'individual-movie',
    standalone: true,
    imports: [CommonModule],
    template: `<div class="movie-card">
    <img src={{image}} class="movie-image">
        <div class="movie-content">
            <h2 class="movie-title">{{title}}</h2>
            <p class="movie-overview">{{overview}}</p>
            <ul class="movie-genres">
                <li *ngFor="let genre of genres">{{genre}}</li>
            </ul>
        </div>
    </div>`,
    styleUrl: './app.individualMovie.css'
})


export class Movie {
    @Input()
    title!: string;
    @Input()
    image!: string;
    @Input()
    overview!: string;
    @Input()
    genres!: string[];
}
