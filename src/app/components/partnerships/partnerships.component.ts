import { Component, ElementRef, ViewChild } from '@angular/core';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

@Component({
  selector: 'app-partnerships',
  standalone: true,
  imports: [],
  templateUrl: './partnerships.component.html',
  styleUrl: './partnerships.component.css'
})



export class PartnershipsComponent {
  @ViewChild('box', { static: false }) box!: ElementRef;

  ngAfterViewInit() {
   
    this.loadCards()
  }

  
loadCards(): void{
  const boxes = document.querySelectorAll('.cardsContent')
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


}
