import { Component, ElementRef, EventEmitter, Input, Output, ViewChild } from '@angular/core';

@Component({
  selector: 'app-side-bar',
  standalone: true,
  imports: [],
  templateUrl: './side-bar.component.html',
  styleUrl: './side-bar.component.css'
})
export class SideBarComponent {
  @Input() menu!: boolean;
  @Output() messageEvent = new EventEmitter<boolean>();
  @ViewChild('searchInput') searchInput!: ElementRef;

  toggle(menu : boolean,div: string):void{
    const divv : any | null= document.getElementById('welcom')
    divv.style.left ='-100%'
    localStorage.setItem('clicknav', 'true');
    this.messageEvent.emit(menu);
    document.getElementById(div)?.scrollIntoView({ behavior: "smooth" });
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
        this.toggle(true,'welcom')
    }
  }

}
