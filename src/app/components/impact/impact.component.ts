import { CommonModule } from '@angular/common';
import { Component, ElementRef, AfterViewInit, ViewChild, HostListener } from '@angular/core';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

@Component({
  selector: 'app-impact',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './impact.component.html',
  styleUrl: './impact.component.css'
})
export class ImpactComponent {
  @ViewChild('scrollContainer', { static: false }) scrollContainer!: ElementRef;
  scrollAmount = 0

  slide : number = 1

  ngAfterViewInit() {
    this.loadText()
    this.slideToggle()

  }

  
  @HostListener("window:scroll", [])
  onWindowScroll() {
    let scrollAmount = window.scrollY; // Get current vertical scroll position
    this.scrollAmount = scrollAmount
    // Smoothly animate horizontal movement based on scrollY
    this.scrollContainer?.nativeElement ? gsap.to(this.scrollContainer.nativeElement, {
      x: scrollAmount , // Move the container left
      duration: 1,    // Smooth transition
      ease: "power2.out"
    }) : null

  }

  toggle() : void{
    this.slide >= 4 ? this.slide = 1 : this.slide++
  }

  slideToggle(): void{
    setInterval(() => {
      this.toggle()
    }, 5000);
  }

  
loadText(): void{
  const boxes = document.querySelectorAll('.textContent')
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          
          entry.target.classList.add('r')
        }else{
          entry.target.classList.remove('r')
        }
      })
    },
    {threshold: 0.5}
  )

  boxes.forEach((box) => observer.observe(box))
}


}
