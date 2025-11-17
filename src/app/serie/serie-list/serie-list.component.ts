import { Component, OnInit } from '@angular/core';
import { Serie } from '../serie';
import { SerieService } from '../serie.service';

@Component({
  selector: 'app-serie-list',
  standalone: false,
  templateUrl: './serie-list.component.html',
  styleUrl: './serie-list.component.css',
})
export class SerieListComponent implements OnInit {
  series: Array<Serie> = [];
  averageSeasons: number = 0;
  selectedSerie?: Serie;

  constructor(private serieService: SerieService){}

  ngOnInit(){
    this.series=this.getSeriesList();
  }

  onRowClick(serie:Serie){
    this.selectedSerie = serie;
  }

  getSeriesList(): Array<Serie>{
      this.serieService.getSeries().subscribe((series) => {
    this.series = series;
    this.calculateAverageSeasons()
  });
  return this.series
  }

  calculateAverageSeasons(){
    let total: number = 0;
    this.series.forEach(serie =>{
        total = total + serie.seasons;
     });
     this.averageSeasons= total/this.series.length;
}
}
