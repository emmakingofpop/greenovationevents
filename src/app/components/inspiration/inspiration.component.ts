import { CommonModule } from '@angular/common';
import { Component, ElementRef, AfterViewInit, ViewChild, HostListener } from '@angular/core';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
gsap.registerPlugin(ScrollTrigger);

@Component({
  selector: 'app-inspiration',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './inspiration.component.html',
  styleUrl: './inspiration.component.css'
})
export class InspirationComponent implements AfterViewInit{
  
  ngAfterViewInit() {
    

   this.loadText()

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
