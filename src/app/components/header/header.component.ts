import { CommonModule } from '@angular/common';
import { Component, AfterViewInit, ViewChild, ElementRef, HostListener, OnInit, OnDestroy ,Renderer2 } from '@angular/core';
import gsap from 'gsap';
import { SideBarComponent } from "../side-bar/side-bar.component";
@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, SideBarComponent],
  templateUrl: './header.component.html',
  styleUrl: './header.component.css'
})



export class HeaderComponent implements OnInit, OnDestroy{
  @ViewChild('videoPlayer', { static: false }) video!: ElementRef;
  @ViewChild('scrollContainer', { static: false }) scrollContainer!: ElementRef;
  @ViewChild('ad') myDiv!: ElementRef;
  @ViewChild('searchInput') searchInput!: ElementRef;
  foundElements: HTMLElement[] = [];
  bodyText : any | null = null
  currentIndex: number = 0;
  currentSlide : number = 0;
  slideInterval: any;
  isVisible : boolean = true
  menu : boolean = true
  scrollAmount : number = 0
  
  bgColor: string = 'rgba(0, 0, 0, 0.411)'; // Default background color

  constructor(private renderer: Renderer2, private el: ElementRef) {}

  carouselItems = [
    {
      title: 'Reduce our Carbon Footprint, Promote Sustainability!',
      description: 'Discover the latest advancements in green energy technology and how they are shaping a sustainable future.',
      background: 0
    },
    {
      title: 'Reduce Environmental impact, Conserve Natural Resources!',
      description: 'Stay up-to-date with the latest trends in eco-friendly event planning and management.',
      background: 1
    },
    {
      title: 'Ethical food sourcing for your event!',
      description: 'We care very much about the entire farm-to-table cycle of all the food for your event',
      background: 2
    },
    {
      title: 'Deserve Eco-friendly, affordable and Sustainable Events with greater Memories',
      description: 'Learn about our innovative and sustainable solutions for creating memorable events with minimal environmental impact.',
      background: 3
    },
    {
	    title: 'Protect and Conserve our Planet',
	    description: 'Allow us take you on a noval and enjoyable experience of planet conservation.',
	    background: 4
    }
  ];

  ngAfterViewInit() {
    const vid = this.video.nativeElement;
    vid.muted = true; // Ensure autoplay works
    vid.play().catch(( error : any ) => {
      console.log('Autoplay prevented:', error);
    });

      
  
  }

  

  
  // detect devices

  detectDeviceByWidth() : string {
    const width = window.innerWidth;
    if (width <= 480) {
      return 'Mobile'
    }
    if (width <= 1024) {
      return 'Tablet'
    }

    return 'Desktop'
  }




  @HostListener("window:scroll", [])
  onWindowScroll() {
    let scrollAmount = window.scrollY || document.documentElement.scrollTop ; // Get current vertical scroll position
    this.scrollAmount = scrollAmount
    if (scrollY > 100) {
      this.bgColor = 'rgba(0, 0, 0, 0.11)'; // Change background after scrolling 100px
    } else {
      this.bgColor = 'rgba(0, 0, 0, 0.411)'; // Default background
    }

    if (this.detectDeviceByWidth() == 'Tablet' ||this.detectDeviceByWidth() =='Mobile') {
      
    scrollAmount >= 300 ? scrollAmount = 3000 : scrollAmount = scrollAmount

    }else{

      scrollAmount >= 499 ? scrollAmount = 3000 : scrollAmount = scrollAmount

    }

    // Smoothly animate horizontal movement based on scrollY
    gsap.to(this.scrollContainer.nativeElement, {
      x: -scrollAmount , // Move the container left
      duration: 0.5,    // Smooth transition
      ease: "power2.out"
    });

    
  }

  ngOnInit() {
    this.startCarousel();

  }


  setCarousel(nav : number): void{
    this.currentSlide = nav
  }

  startCarousel() {
    this.slideInterval = setInterval(() => {
      this.isVisible = !this.isVisible
      this.currentSlide >3 ? this.currentSlide = 0 : this.currentSlide++
      
    }, 5000); // Change slide every 5 seconds
  }


  ngOnDestroy() {
    clearInterval(this.slideInterval);
  }

  toggle(newMenu: boolean):void{
    this.menu = newMenu
  }

  scrollToSection(nav:string) {
    const div : any | null= document.getElementById('welcom')
    div.style.left ='-100%'
    localStorage.setItem('clicknav', 'true');
    document.getElementById(nav)?.scrollIntoView({ behavior: "smooth", block: 'start'  });
  }

  searchAndScroll(word: string): void {
    const regex = new RegExp(word, 'i');
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
        acceptNode: (node ) => regex.test(node.nodeValue as string) ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT
    });

    const node = walker.nextNode();
    if (node) {
        const span = document.createElement('span');
        span.textContent = node.nodeValue;
        span.style.backgroundColor = '#0f3e35';
        span.classList.add('highlight');
        node.parentNode?.replaceChild(span, node);
        span.scrollIntoView({ behavior: 'smooth', block: 'center' });
        this.searchInput.nativeElement.value = '';
    }
  }


}
