import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-list-task',
  templateUrl: './list-task.page.html',
  styleUrls: ['./list-task.page.scss'],
  standalone: false
})
export class ListTaskPage implements OnInit {

  tasks: string[] = ['Tarea 1', 'Tarea 2', 'Tarea 3'];

  constructor() { }

  ngOnInit() {
  }

}
