import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { MovieGrid } from './app.movie-grid-page';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';
import { Movie } from './app.individualMovie';

const API_KEY = '8485511170ff8ac96b5757254b3b4425'; // Use v3
var BASE_URL = '';

const GENRE_URL = 'https://api.themoviedb.org/3/genre/movie/list?api_key='
  + API_KEY
  + '&language=en-US';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, Movie, FormsModule, MovieGrid],
  template: `
  <header class="page-header">
    <h1 class="logo">Newflix</h1>
    <nav class="nav-links">
      <a href="">Home</a>
      <a href="">About</a>
    </nav>
    <div class="controls">
      <select [(ngModel)]="selectedGenre" (change)="onGenreChange()">
          <option *ngFor="let genre of _genreArray" [value]="genre.id">
            {{genre.name}}
          </option>
      </select>
      
      <button (click)= "decreasePageNumber()">-</button>
      <button (click)= "increasePageNumber()">+</button>
    
    </div>
    <p class="page-info">Page {{pageNumber}} / {{totalPages}}</p>
  </header>

  <div class="movie-grid">
    <individual-movie *ngFor="let movie of _movieArray"
     [title] = movie.original_title
     [image]="generateImageURL(movie.poster_path)"
     [overview]=movie.overview
     [genres] = "getGenreNames(movie.genre_ids)">
    </individual-movie>
  </div>
  `,
  styleUrl: "./app.css"
})

export class App {

  _movieArray!: Array<any>;
  _genreArray!: Array<any>;
  _genreMap!: Map<number, string>;
  _http: HttpClient;

  selectedGenre!: number;

  startDateOfSearch!: string;
  endDateOfSearch!: string;

  totalPages!: number;
  pageNumber!: number;

  constructor(private http: HttpClient) {
    this._http = http;
  }

  ngOnInit() {
    this.pageNumber = 1;
    this.getGenres();
    this.getDateRange();
  }

  getGenres(): void {
    this._http.get<{ genres: any[] }>(GENRE_URL)
      .subscribe({
        next: (data) => {
          this._genreArray = data.genres;

          if(this._genreArray.length > 0)
          {
            this._genreMap = new Map(this._genreArray.map(genre => [genre.id, genre.name]));
            this.selectedGenre = this._genreArray.at(0).id;
            this.generateBaseURL();
            this.getMovies();
          }
        },
        error: (error) => {
          alert(error);
          console.error(error);
        }
      });
  }

  getMovies(): void {
    this._http.get<{ page: number; total_pages: number; results: any[] }>(BASE_URL)
      .subscribe({
        next: (data) => {
          const page = data.page;
          this.totalPages = data.total_pages;
          console.log(this.totalPages)
          this._movieArray = data.results;
          console.log(this._movieArray)
        },
        error: (error) => {
          alert(error);
          console.error(error);
        }
      });
  }


  getDateRange() {
    let today = new Date();
    this.endDateOfSearch = this.getFormattedDate(today);
    let thirtyDaysAgo = new Date();
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
    this.startDateOfSearch = this.getFormattedDate(thirtyDaysAgo);
  }

  getFormattedDate(dt: Date) {
    let day = ''
    let month = ''
    let year = ''
    if (dt.getDate() < 10) {
      day = '0' + dt.getDate()
    }
    else {
      day = (dt.getDate()).toString()
    }
    if (dt.getMonth() < 9) {
      month = '0' + (dt.getMonth() + 1);
    }
    else {
      month = (dt.getMonth() + 1).toString();
    }
    year = (dt.getFullYear()).toString();
    return year + '-' + month + '-' + day;
  }


  generateBaseURL() {
    BASE_URL = 'http://api.themoviedb.org/3/discover/movie?api_key='
      + API_KEY
      + '&primary_release_date.gte=' + this.startDateOfSearch
      + '&primary_release_date.lte=' + this.endDateOfSearch
      + '&page='+ this.pageNumber +
      '&with_genres=' + this.selectedGenre
  }
  
  generateImageURL(imgBackdrop: string) {
    let fullURL = "https://image.tmdb.org/t/p/w500" + imgBackdrop;
    return fullURL;
  }

  onGenreChange()
  {
    this.pageNumber = 1;
    this.generateBaseURL()
    this.getMovies()
  }

  increasePageNumber()
  {
    if(this.pageNumber + 1 <=  this.totalPages)
    {
      this.pageNumber += 1;
      this.generateBaseURL()
      this.getMovies()
    }
  }

  decreasePageNumber()
  {
    if(this.pageNumber - 1 > 0)
    {
      this.pageNumber -= 1;
      this.generateBaseURL()
      this.getMovies()
    }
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
