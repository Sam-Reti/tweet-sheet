import { Component, inject } from '@angular/core';
import { Crudservice } from '../crudservice';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { map } from 'rxjs/operators';

import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { AsyncPipe, DatePipe } from '@angular/common';

@Component({
  selector: 'app-bird-tracker',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    AsyncPipe,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatButtonModule,
    MatIconModule,
    DatePipe,
    MatDatepickerModule,
    MatNativeDateModule,
  ],
  templateUrl: './bird-tracker.html',
  styleUrls: ['./bird-tracker.css'],
})
export class BirdTracker {
  private userService = inject(Crudservice);

  birds = this.userService.getBirds().pipe(
    map((birds: any[]) =>
      birds.map((bird) => ({
        ...bird,
        date: bird.date && bird.date.toDate ? bird.date.toDate() : bird.date,
      })),
    ),
  );

  formGroup = new FormGroup({
    species: new FormControl(''),
    gender: new FormControl(''),
    location: new FormControl(''),
    date: new FormControl(''),
  });

  addBird() {
    const rawDate = this.formGroup.value.date;
    const bird = {
      Species: this.formGroup.value.species ?? '',
      Gender: this.formGroup.value.gender ?? '',
      Location: this.formGroup.value.location ?? '',
      date:
        rawDate && typeof rawDate === 'object' && 'getTime' in rawDate
          ? rawDate
          : rawDate
            ? new Date(rawDate)
            : new Date(),
    };

    if (!bird.Species || !bird.Gender || !bird.Location || !bird.date) {
      return;
    }

    this.userService.addBird(bird).then(() => {
      this.formGroup.reset();
    });
  }

  deleteBird(id: string) {
    this.userService.deleteBird(id);
  }
}
