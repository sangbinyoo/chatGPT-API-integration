import { HttpClient } from '@angular/common/http';
import { Component, inject, OnInit, signal, ViewChild, ElementRef } from '@angular/core';
import { NzButtonModule } from 'ng-zorro-antd/button';
import { NzInputModule } from 'ng-zorro-antd/input';
import { NzSpinModule } from 'ng-zorro-antd/spin';
import { lastValueFrom } from 'rxjs';
@Component({
  selector: 'app-main-layout',
  imports: [
    NzButtonModule,
    NzInputModule,
    NzSpinModule,
  ],
  templateUrl: './main-layout.html',
  styleUrl: './main-layout.scss',
})
export class MainLayout implements OnInit {
  @ViewChild('questionInput') questionInput!: ElementRef<HTMLInputElement>;
  
  responses = signal<{ id: number, response:any, question:string }[]>([]);
  idx = 0;
  http = inject(HttpClient);
  isLoading = signal(false);
  ngOnInit(){
    console.log('MainLayout initialized');
  }

  async onEnter(event: any) {
    try {
      this.isLoading.set(true);
      const response = await lastValueFrom(this.http.post('http://localhost:3000/openai', { message: event.target.value }));

      this.responses.update(items => [...items, { id: this.idx++, response :response, question: event.target.value }]);
    } catch (error) {
      console.error('API Error:', error);
    }finally{
      event.target.value = '';      
      setTimeout(() => {
        this.isLoading.set(false);
        this.questionInput?.nativeElement.focus();
      }, 0);
    }
  }
}
