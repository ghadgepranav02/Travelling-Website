import { Component } from '@angular/core';

@Component({
  selector: 'daddy-stats-counter',
  templateUrl: './stats-counter.component.html',
  styleUrls: ['./stats-counter.component.scss']
})
export class StatsCounterComponent {
  stats = [
    { icon: '😊', value: 870641, label: 'Happy guests', current: 0 },
    { icon: '🏆', value: 67517, label: 'Tours completed', current: 0 },
    { icon: '👨‍💼', value: 325, label: 'Tour Experts', current: 0 },
    { icon: '📍', value: 2500, label: 'Tour destinations', current: 0 },
  ];

  ngOnInit(): void {
    this.animateCounters();
  }

  animateCounters() {
    this.stats.forEach((stat, index) => {
      let step = Math.ceil(stat.value / 200); 
      let interval = setInterval(() => {
        if (stat.current < stat.value) {
          stat.current += step;
        } else {
          stat.current = stat.value; 
          clearInterval(interval);
        }
      }, 30);
    });
  }
}
