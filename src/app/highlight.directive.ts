import { Directive ,ElementRef, HostBinding, HostListener } from '@angular/core';

@Directive({
  selector: '[appHighlight]',
  standalone: true,
  // host: ({
  //    '[style.color]': '"green"',
  //   '(mouseenter)': 'onMouseEnter()',
  //   '(mouseleave)': 'onMouseLeave()',
  //   '(click)': 'onClick()',
    
  // }),
})
export class HighlightDirective {
  constructor(private e1: ElementRef) {}


  @HostBinding('style.backgroundColor') color: string = 'black';

  
  @HostListener('mouseenter')
    onMouseEnter() {
      this.e1.nativeElement.style.color='green';
      this.color='yellow';
    }


    @HostListener('mouseleave') 
    onMouseLeave() {
      this.e1.nativeElement.style.color='black';
    
    }
    @HostListener('click') onClick() {
      this.e1.nativeElement.style.color='red';
    }
  }


