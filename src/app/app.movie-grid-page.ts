import { Component } from '@angular/core';
import { Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Movie } from './app.individualMovie';
import { AnyCatcher } from 'rxjs/internal/AnyCatcher';

@Component({
    imports: [Movie],
    template: `<div class="movie-grid">
    <individual-movie *ngFor="let movie of _movieArray"
     [title] = movie.original_title
     [image]="generateImageURL(movie.poster_path)"
     [overview]=movie.overview
     [genres] = "getGenreNames(movie.genre_ids)">
    </individual-movie>
  </div>`
})
export class MovieGrid 
{
    @Input()
    _movieArray!: Array<any>;

    @Input()
    _genreMap!: Map<number, string>;

    generateImageURL(imgBackdrop: string) 
    {
        let fullURL = "https://image.tmdb.org/t/p/w500" + imgBackdrop;
        return fullURL;
    }

    
  getGenreNames(ids:number[])
  {
    let genres: string[] = [];

    for(let id of ids)
    {
      let genre = this._genreMap.get(id)

      if(genre)
      {
        genres.push(genre);
      }
    }

    return genres;
  }


}


