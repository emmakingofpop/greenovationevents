import { ChangeDetectorRef, Component, ElementRef, ViewChild} from '@angular/core';
import { HeaderComponent } from "../components/header/header.component";
import { InspirationComponent } from "../components/inspiration/inspiration.component";
import { PartnershipsComponent } from "../components/partnerships/partnerships.component";
import { ImpactComponent } from "../components/impact/impact.component";
import { SolutionsComponent } from "../components/solutions/solutions.component";
import { ConnectComponent } from "../components/connect/connect.component";
import { ServicesComponent } from "../components/services/services.component";
import { CommonModule } from '@angular/common';
import gsap from 'gsap';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule,HeaderComponent, InspirationComponent, PartnershipsComponent, ImpactComponent, SolutionsComponent, ConnectComponent, ServicesComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})



export class HomeComponent {
  @ViewChild('animatedText') animatedText!: ElementRef;
  clicknav : string | null = 'false'

  ngAfterViewInit(){
    const width = window.innerWidth;
    const body : any | null = document.querySelector('.view')
    localStorage.setItem('clicknav','')
    if (width<=1024) {
      body.style.width = '100%'
      body.style.height = '100%'
    }else{
        body.style.width = '100%'
        body.style.height = '100%'
    }
    
    setInterval(() => {
      this.clicknav = this.getLocalstorage()
    }, 500);

    this.loadText()
  }

  getLocalstorage(): string | null {
    return localStorage.getItem('clicknav') || 'false'
  }

  loadText(): void{
    const boxes = document.querySelectorAll('span')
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
      {threshold: 0.2}
    )
    
    boxes.forEach((box) => {
      
    })
  }
}
