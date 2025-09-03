import { Component, OnInit, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { TodosService } from './_services/todos.service';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit {
  public constructor(private todoService: TodosService) { };

  protected readonly title = signal('testes_unitarios_jasmine_testbed');

  ngOnInit(): void {
    this.todoService.getAllTodos().subscribe(
      (response) => { console.log(response); }
    );

    this.todoService.getTodoPeloId(1).subscribe(
      (response) => { console.log(response); }
    );
  }
}
