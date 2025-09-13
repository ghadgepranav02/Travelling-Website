import { Component, ElementRef, ViewChild, AfterViewInit, HostListener } from '@angular/core';
import { PACKAGES, TravelPackage } from '../shared/packages';

@Component({
  selector: 'daddy-packages-list',
  templateUrl: './packages-list.component.html',
  styleUrls: ['./packages-list.component.scss']
})
export class PackagesListComponent implements AfterViewInit {
  packages: TravelPackage[] = PACKAGES;

  // ==== Carousel Setup ====
  @ViewChild('carousel', { static: true }) carouselRef!: ElementRef<HTMLDivElement>;

  images: string[] = [
    // replace with your assets
    'assets/img/mainimg1.jpg',
    'assets/img/mainimg2.jpg',
    'assets/img/mainimg3.jpg',
    'assets/img/mainimg4.webp'
  ];

  index = 0;
  private startX = 0;         // pointer down X
  private dragging = false;
  private dragOffset = 0;     // px during drag
  private viewport = 0;       // carousel width in px
  transition = 'transform 360ms ease';

  get transform(): string {
    const base = -(this.index * this.viewport);
    const offset = this.dragging ? this.dragOffset : 0;
    return `translate3d(${base + offset}px, 0, 0)`;
  }

  ngAfterViewInit(): void {
    this.measure();
  }

  @HostListener('window:resize')
  onResize() { this.measure(); }

  private measure() {
    this.viewport = this.carouselRef.nativeElement.clientWidth;
  }

  // ==== Carousel Controls ====
  next() {
    this.jumpTo(this.index + 1);
  }

  prev() {
    this.jumpTo(this.index - 1);
  }

  goTo(i: number) {
    this.jumpTo(i);
  }

  private jumpTo(i: number) {
    this.transition = 'transform 360ms ease';
    const last = this.images.length - 1;
    this.index = Math.max(0, Math.min(i, last));
  }

  onKeydown(e: KeyboardEvent) {
    if (e.key === 'ArrowRight') this.next();
    else if (e.key === 'ArrowLeft') this.prev();
  }

  onPointerDown(e: PointerEvent) {
    (e.target as Element).setPointerCapture?.(e.pointerId);
    this.transition = 'none';
    this.dragging = true;
    this.startX = e.clientX;
    this.dragOffset = 0;
  }

  onPointerMove(e: PointerEvent) {
    if (!this.dragging) return;
    this.dragOffset = e.clientX - this.startX;
  }

  onPointerUp(e: PointerEvent) {
    if (!this.dragging) return;
    this.dragging = false;

    const threshold = Math.max(40, this.viewport * 0.12); // 12% swipe
    if (this.dragOffset <= -threshold) {
      this.index = Math.min(this.index + 1, this.images.length - 1);
    } else if (this.dragOffset >= threshold) {
      this.index = Math.max(this.index - 1, 0);
    }

    this.dragOffset = 0;
    this.transition = 'transform 360ms ease';
  }
}
