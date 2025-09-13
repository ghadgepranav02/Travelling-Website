import { Component, OnDestroy, OnInit } from '@angular/core';

@Component({
  selector: 'daddy-carousel',
  templateUrl: './carousel.component.html',
  styleUrls: ['./carousel.component.scss']
})
export class CarouselComponent implements OnInit, OnDestroy {
  items = [
    { title: 'Tamil Nadu',        image: 'assets/img/tamilnadu.jpg' },
    { title: 'Rajasthan',         image: 'assets/img/rajasthan.jpg' },
    { title: 'Jammu & Kashmir',   image: 'assets/img/kashmir.jpg' },
    { title: 'Switzerland',       image: 'assets/img/switzerland.jpg' },
    { title: 'Spain',             image: 'assets/img/spain.jpg' },
    { title: 'Uttarakhand',       image: 'assets/img/uttarakhand.jpg' },

    // keep at least one remote image for quick sanity check:
    // { title: 'Test', image: 'https://picsum.photos/600/400' },
  ];

  currentIndex = 0;

  // --- Autoplay (optional) ---
  autoplay = true;
  intervalMs = 3000;
  private timer?: any;

  ngOnInit(): void {
    if (this.autoplay) this.startAutoplay();
  }

  ngOnDestroy(): void {
    this.stopAutoplay();
  }

  nextSlide(): void {
    this.currentIndex = (this.currentIndex + 1) % this.items.length;
  }

  prevSlide(): void {
    this.currentIndex = (this.currentIndex - 1 + this.items.length) % this.items.length;
  }

  positionClass(i: number): string {
    if (i === this.currentIndex) return 'active';
    const prev = (this.currentIndex - 1 + this.items.length) % this.items.length;
    const next = (this.currentIndex + 1) % this.items.length;
    if (i === prev) return 'prev-item';
    if (i === next) return 'next-item';
    return 'hidden';
  }

  // --- autoplay helpers ---
  onMouseEnter(): void { this.stopAutoplay(); }
  onMouseLeave(): void { if (this.autoplay) this.startAutoplay(); }

  private startAutoplay(): void {
    this.stopAutoplay();
    this.timer = setInterval(() => this.nextSlide(), this.intervalMs);
  }

  private stopAutoplay(): void {
    if (this.timer) { clearInterval(this.timer); this.timer = undefined; }
  }
}
