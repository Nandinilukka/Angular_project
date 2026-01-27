import { Component, computed, input } from '@angular/core';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import {
  IconDefinition,
  faStar,
  faStarHalfStroke,
} from '@fortawesome/free-solid-svg-icons';
import { faStar as faStarEmpty } from '@fortawesome/free-regular-svg-icons';

@Component({
  selector: 'app-ratings',
  imports: [FontAwesomeModule],
  templateUrl: './ratings.component.html',
  styleUrl: './ratings.component.css',
})
export class RatingsComponent {
  score = input<number>(0);

  faStar = faStar;
  faStarHalfStroke = faStarHalfStroke;
  faStarEmpty = faStarEmpty;

  //computed signal for stars
  stars = computed(() => {
    const value = Math.min(this.score(), 5); // this ensure no one gives s 6 stars rating
    const icons: IconDefinition[] = []; //special type of object - that comes from fontawesome library
    //it describes the structure of icon like fullstar. half staretc

    const solid = Math.floor(value); //removing decimal part
    const half = value - solid >= 0.5;

    for (let i = 0; i < solid; i++) {
      icons.push(this.faStar);
    }

    if (half) {
      icons.push(this.faStarHalfStroke);
    }

    while (icons.length < 5) {
      icons.push(this.faStarEmpty);
    }
    return [...icons];
  });
}
