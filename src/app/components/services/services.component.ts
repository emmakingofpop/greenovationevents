import { CommonModule } from '@angular/common';
import { Component, ElementRef, OnDestroy, OnInit, ViewChild } from '@angular/core';

@Component({
  selector: 'app-services',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './services.component.html',
  styleUrl: './services.component.css'
})
export class ServicesComponent  implements OnInit, OnDestroy {
@ViewChild('videoPlayer', { static: false }) video!: ElementRef;
@ViewChild('services', { static: false }) serviceContent!: ElementRef;
text1 : string = 'At Greenovation Events, we turn your dreams into unforgettable experiences'
characters1 : string[] = []
currentSlide : number = 0;
slideInterval: any;
isVisible : boolean = false
num : number = 100
services = [
  'Catering/Food Services','Audio-Visual Services','Photography and Videography',
  'Entertainment','Decorations and Theming','Logistics and Planning',
  'Venue Services','Technology and Connectivity','Security and Safety',
  'Promotional and Marketing Services','Furniture and Equipment Rentals','Special Services',
  'Transportation Services','Health and Wellness'
]

ngAfterViewInit() {
 

  this.loadImages()
  this.loadText()
  this.loadCapitalText()
  this.loadCapitalText2()
}

ngOnInit() {
  this.startCarousel();
  this.characters1 = this.text1.split("")

}


startCarousel() {
  
  this.slideInterval = setInterval(() => {
    this.isVisible = !this.isVisible
    this.currentSlide > 12 ? this.currentSlide = 0 : this.currentSlide++
    
  }, 5000); // Change slide every 5 seconds
}


ngOnDestroy() {
  clearInterval(this.slideInterval);
}

loadImages(): void{
  const boxes = document.querySelectorAll('.boxx')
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
    {threshold: 0.3}
  )

  boxes.forEach((box) => observer.observe(box))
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
    {threshold: 0.3}
  )

  boxes.forEach((box) => observer.observe(box))
}


loadCapitalText(): void{
  const boxes = document.querySelectorAll('.CapitalTextContent')
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          
          entry.target.classList.add('rr')
        }else{
          entry.target.classList.remove('rr')
        }
      })
    },
    {threshold: 0.3}
  )

  boxes.forEach((box) => observer.observe(box))
}


loadCapitalText2(): void{
  const boxes = document.querySelectorAll('.CapitalTextContent2')
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          
          entry.target.classList.add('rr2')
        }else{
          entry.target.classList.remove('rr2')
        }
      })
    },
    {threshold: 0.5}
  )

  boxes.forEach((box) => observer.observe(box))
}

toggle(num: number) : void {
  this.num = num
}

}
