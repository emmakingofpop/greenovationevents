import { CommonModule } from '@angular/common';
import { Component, ElementRef, AfterViewInit, ViewChild } from '@angular/core';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

@Component({
  selector: 'app-solutions',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './solutions.component.html',
  styleUrl: './solutions.component.css'
})
export class SolutionsComponent {
  
  modal : number = 0
  
  ngAfterViewInit() {

    this.loadText()
    this.loadCards()
  }

  
  getCardContent(title: number) {
    switch (title) {
      case 1:
        return {title:'Sustainable event management',desc:'From concept to execution, we manage all aspects of event planning with a focus on sustainability.'};
      case 2:
        return {title:'Eco-friendly venues',desc:'Partnering with eco-friendly venues which follow green practices, including energy efficiency and waste management.'};
      case 3:
        return {title:'Organic plant-based menu',desc:'Offering organic, locally sourced, and plant-based menu options to reduce the carbon footprint.'};
      case 4:
        return {title:'Recycled decorations',desc:'Using reusable, biodegradable, and recycled materials for decorations and event supplies.'};
      case 5:
        return {title:'Eco-friendly transport',desc:'Promoting carpooling, shuttle services, and the use of electric or hybrid vehicles.'};
      case 6:
        return {title:'Zero-waste strategy',desc:'Implementing zero-waste strategies, including recycling, composting, and reducing single-use plastics.'};
      case 7:
        return {title:'Sustainability certification',desc:'Providing certification for events that meet high sustainability standards.'};
      case 8:
        return {title:'Event monitoring platform',desc:'Build a bespoke platform i.e dashboard to monitor and evaluate seamless event delivery, real time data to maximise efficiency.'};
      default:
        return {title:'',desc:''};
    }
  }

  toggle(nav: number): void {
    this.modal = nav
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


loadText(): void{
  const boxes : any | null = document.querySelectorAll('.icon')
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          
          entry.target.classList.add('rrr')
        }else{
          entry.target.classList.remove('rrr')
        }
      })
    },
    {threshold: 0.3}
  )

  boxes.forEach((box : any) => {
    observer.observe(box)
    
  })
}

}
