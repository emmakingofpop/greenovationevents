import { Component, ElementRef, AfterViewInit, ViewChild } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';

import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CommonModule } from '@angular/common';
import { FooterComponent } from "../footer/footer.component";

gsap.registerPlugin(ScrollTrigger);

@Component({
  selector: 'app-connect',
  standalone: true,
  imports: [CommonModule, FormsModule, HttpClientModule, FooterComponent],
  templateUrl: './connect.component.html',
  styleUrl: './connect.component.css'
})
export class ConnectComponent {
  
  event = {
    organizationName: '',
    firstName: '',
    surname: '',
    countryCode: '',
    phoneNumber: '',
    email: '',
    type: '',
    guestCount: '',
    date: '',
    time: '',
    budget: '',
    venueSelection: '',
    services: [] as string[],  // Explicitly type as string[]
    details: ''
  };

  expandedSections: number[] = [];

  eventTypes = ["Conference", "Seminar", "Workshop", "Webinar", "Meeting", "Training Session", "Networking Event", "Trade Show", "Exhibition", "Fair", "Festival", "Concert", "Fundraiser", "Gala", "Award Ceremony", "Product Launch", "Press Conference", "Book Signing", "Reception", "Wedding", "Birthday Party", "Anniversary Party", "Graduation Party", "Baby Shower", "Bridal Shower", "Retirement Party", "Corporate Party", "Holiday Party", "Themed Party", "Dinner Party", "Cocktail Party", "Community Event", "Charity Event", "Sports Event", "Team Building Event", "Religious Ceremony", "Cultural Event", "Open House", "Tour", "Film Screening", "Auction", "Pop-up Event", "Silent Auction", "Hackathon", "Debate", "Panel Discussion", "Roundtable Discussion", "Symposium", "Town Hall Meeting", "Reunion", "Picnic", "BBQ", "Camp", "Lecture", "Tutorial", "Focus Group", "Brainstorming Session", "Strategy Session", "Planning Meeting", "Consultation", "Other"];
  guestCounts = ["10 - 50", "50 - 100", "100 - 150", "150 - 200", "200 - 250", "250 - 300", "350 - 400", "450 - 500", "500+"];
  budgets = ["R50k - R100k", "R100k - R150k", "R150k - R200k", "R250k - R300k", "R300k - R350K", "R350k - R400k", "R400k - R450k", "R450k - R500k", "R500k+"];
  servicesList = [
    { value: 'Catering/Food Services', label: 'Catering/Food Services' },
    { value: 'Audio-Visual Services', label: 'Audio-Visual Services' },
    { value: 'Photography/Videography', label: 'Photography/Videography' },
    { value: 'Entertainment', label: 'Entertainment' },
    { value: 'Decorations and Theming', label: 'Decorations and Theming' },
    { value: 'Logistics and Planning', label: 'Logistics and Planning' },
    { value: 'Venue Services', label: 'Venue Services' },
    { value: 'Technology and Connectivity', label: 'Technology and Connectivity' },
    { value: 'Security and Safety', label: 'Security and Safety' },
    { value: 'Promotional and Marketing Services', label: 'Promotional and Marketing Services' },
    { value: 'Furniture and Equipment Rentals', label: 'Furniture and Equipment Rentals' },
    { value: 'Special Services', label: 'Special Services' },
    { value: 'Transportation Services', label: 'Transportation Services' },
    { value: 'Health and Wellness', label: 'Health and Wellness' }
  ];


  toggleSection(section: number) {
    const index = this.expandedSections.indexOf(section);
    if (index === -1) {
      this.expandedSections.push(section);
    } else {
      this.expandedSections.splice(index, 1);
    }
  }

  isSectionExpanded(section: number): boolean {
    return this.expandedSections.includes(section);
  }

  toggleService(service: string) {
    const index = this.event.services.indexOf(service);
    if (index === -1) {
      this.event.services.push(service);
    } else {
      this.event.services.splice(index, 1);
    }
  }

  onSubmit() {
    const templateParams = {
      organizationName: this.event.organizationName,
      firstName: this.event.firstName,
      surname: this.event.surname,
      countryCode: this.event.countryCode,
      phoneNumber: this.event.phoneNumber,
      email: this.event.email,
      type: this.event.type,
      guestCount: this.event.guestCount,
      date: this.event.date,
      time: this.event.time,
      budget: this.event.budget,
      venueSelection: this.event.venueSelection,
      services: this.event.services,
      details: this.event.details
    };

   
  }


  ngAfterViewInit() {
    this.loadText()
    
  }

  
loadText(): void{
  const boxes : any | null = document.querySelectorAll('.icon')
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          document.getElementById('mytext')?.classList.add('mytextanimate')
          entry.target.classList.add('rrr')
        }else{
          document.getElementById('mytext')?.classList.remove('mytextanimate')
          entry.target.classList.add('rrr')
        }
      })
    },
    {threshold: 0.5}
  )

  boxes.forEach((box : any) => {
    observer.observe(box)
    
  })
}

 

}
